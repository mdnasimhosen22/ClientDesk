import {
  ArrowLeft,
  Building2,
  CalendarClock,
  FileText,
  Mail,
  Pencil,
  Phone,
  Plus,
  Trash2,
  Upload,
} from "lucide-react";
import { useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { deleteClient, getClient } from "../../api/client.api";
import { addDocument, deleteDocument } from "../../api/document.api";
import {
  addInteraction,
  completeFollowUp,
  deleteInteraction,
  reopenFollowUp,
} from "../../api/interaction.api";
import { createTask, deleteTask, toggleTask } from "../../api/task.api";
import { listUsers } from "../../api/user.api";
import Avatar from "../../components/common/Avatar";
import Button from "../../components/common/Button";
import EmptyState from "../../components/common/EmptyState";
import Loader, { ErrorState } from "../../components/common/Loader";
import Modal, { ConfirmDialog } from "../../components/common/Modal";
import StatusBadge from "../../components/common/StatusBadge";
import InteractionForm, {
  TYPE_ICON,
} from "../../components/forms/InteractionForm";
import TaskForm from "../../components/forms/TaskForm";
import { useToast } from "../../context/ToastContext";
import useAuth from "../../hooks/useAuth";
import useFetch from "../../hooks/useFetch";
import {
  formatBytes,
  formatDate,
  isOverdue,
  isToday,
  relativeDay,
} from "../../utils/formatDate";

export default function ClientDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const toast = useToast();
  const { user, can } = useAuth();
  const fileRef = useRef(null);

  const { data: client, error, reload } = useFetch(() => getClient(id), [id]);
  const [tab, setTab] = useState("activity");
  const [busy, setBusy] = useState(false);
  const [taskModal, setTaskModal] = useState(false);
  const [users, setUsers] = useState(null);
  const [confirm, setConfirm] = useState(null); // { title, message, action }

  if (error)
    return <ErrorState message={error} onRetry={() => navigate("/clients")} />;
  if (!client) return <Loader />;

  // একটা helper: কাজ চালাও → toast → reload
  const run = async (fn, okMsg) => {
    setBusy(true);
    try {
      await fn();
      if (okMsg) toast.success(okMsg);
      await reload();
      return true;
    } catch (e) {
      toast.error(e.message);
      return false;
    } finally {
      setBusy(false);
    }
  };
  //undo korar jonno
  const markDone = async (interactionId) => {
    try {
      await completeFollowUp(interactionId);
      toast.success("Follow-up marked as done", {
        actionLabel: "Undo",
        duration: 7000,
        onAction: async () => {
          try {
            await reopenFollowUp(interactionId);
            toast.success("Follow-up restored");
            reload();
          } catch (e) {
            toast.error(e.message);
          }
        },
      });
      reload();
    } catch (e) {
      toast.error(e.message);
    }
  };

  const openTaskModal = async () => {
    if (can("task:assign") && !users) setUsers(await listUsers());
    setTaskModal(true);
  };

  const nextFollowUp = client.interactions
    .filter((i) => i.followUpDate && !i.followUpDone)
    .map((i) => i.followUpDate)
    .sort()[0];

  const openTasks = client.tasks.filter((t) => t.status === "Pending").length;
  const canToggle = (t) => can("task:assign") || t.assigneeId === user.id;

  const onFile = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (file) await run(() => addDocument(id, file), "Document added");
  };

  return (
    <>
      <Link to="/clients" className="back-link">
        <ArrowLeft size={16} /> Clients
      </Link>

      <div className="detail-head">
        <Avatar name={client.name} size={60} />
        <div className="titles">
          <h1>{client.name}</h1>
          <div className="row">
            <span className="muted">{client.designation || "Contact"}</span>
            {client.org && (
              <>
                <span className="muted">at</span>
                <Link to={`/organizations/${client.org.id}`}>
                  {client.org.name}
                </Link>
              </>
            )}
            <StatusBadge value={client.status} />
          </div>
        </div>
        <div className="row">
          {can("client:edit") && (
            <Button
              variant="secondary"
              icon={Pencil}
              onClick={() => navigate(`/clients/${id}/edit`)}
            >
              Edit
            </Button>
          )}
          {can("client:delete") && (
            <Button
              variant="danger-ghost"
              icon={Trash2}
              onClick={() =>
                setConfirm({
                  title: "Delete client?",
                  message: `“${client.name}” and all their interactions, tasks and documents will be removed permanently.`,
                  confirmLabel: "Delete client",
                  action: async () => {
                    await deleteClient(id);
                    toast.success("Client deleted");
                    navigate("/clients", { replace: true });
                  },
                })
              }
            >
              Delete
            </Button>
          )}
        </div>
      </div>

      <div className="detail-grid">
        <section className="panel">
          <div className="tabs" role="tablist">
            <button
              role="tab"
              aria-selected={tab === "activity"}
              onClick={() => setTab("activity")}
            >
              Activity{" "}
              <span className="count">{client.interactions.length}</span>
            </button>
            <button
              role="tab"
              aria-selected={tab === "tasks"}
              onClick={() => setTab("tasks")}
            >
              Tasks <span className="count">{openTasks}</span>
            </button>
            <button
              role="tab"
              aria-selected={tab === "documents"}
              onClick={() => setTab("documents")}
            >
              Documents <span className="count">{client.documents.length}</span>
            </button>
          </div>

          {tab === "activity" && (
            <div className="panel-body stack" style={{ gap: 24 }}>
              {can("interaction:create") && (
                <InteractionForm
                  submitting={busy}
                  onSubmit={(v) =>
                    run(
                      () => addInteraction({ ...v, clientId: id }),
                      "Interaction logged",
                    )
                  }
                />
              )}

              {client.interactions.length === 0 ? (
                <EmptyState
                  title="No activity yet"
                  message="Log your first call, meeting or email with this client."
                />
              ) : (
                <ul className="timeline">
                  {client.interactions.map((i) => {
                    const Icon = TYPE_ICON[i.type];
                    const late =
                      i.followUpDate &&
                      !i.followUpDone &&
                      isOverdue(i.followUpDate);
                    return (
                      <li key={i.id}>
                        <span className="type-dot">
                          <Icon size={16} />
                        </span>
                        <div className="content">
                          <div className="row-between">
                            <div>
                              <b>{i.type}</b>{" "}
                              <span className="muted small">
                                · {formatDate(i.date)} · {i.userName}
                              </span>
                            </div>
                            {can("interaction:delete") && (
                              <button
                                className="btn btn-ghost btn-icon btn-sm"
                                aria-label="Delete interaction"
                                onClick={() =>
                                  setConfirm({
                                    title: "Delete this interaction?",
                                    message:
                                      "It will be removed from the client’s history.",
                                    action: async () => {
                                      await deleteInteraction(i.id);
                                      toast.success("Interaction deleted");
                                    },
                                  })
                                }
                              >
                                <Trash2 size={15} />
                              </button>
                            )}
                          </div>
                          <p>{i.summary}</p>
                          {i.followUpDate && (
                            <span
                              className={`followup-chip ${i.followUpDone ? "done" : late ? "late" : ""}`}
                            >
                              <CalendarClock size={14} />
                              {i.followUpDone
                                ? `Follow-up done (${formatDate(i.followUpDate)})`
                                : `Follow up ${relativeDay(i.followUpDate).toLowerCase()}`}
                              {!i.followUpDone && (
                                <button onClick={() => markDone(i.id)}>
                                  Mark done
                                </button>
                              )}
                            </span>
                          )}
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          )}

          {tab === "tasks" && (
            <>
              <div className="panel-head">
                <h2>Tasks for {client.name.split(" ")[0]}</h2>
                {can("task:create") && (
                  <Button size="sm" icon={Plus} onClick={openTaskModal}>
                    Add task
                  </Button>
                )}
              </div>
              {client.tasks.length === 0 ? (
                <EmptyState
                  title="No tasks"
                  message="Add a task to keep track of what you owe this client."
                />
              ) : (
                client.tasks.map((t) => (
                  <div
                    className={`task-row ${t.status === "Done" ? "done" : ""}`}
                    key={t.id}
                  >
                    <button
                      className="check"
                      role="checkbox"
                      aria-checked={t.status === "Done"}
                      aria-label={`Mark “${t.title}” as ${t.status === "Done" ? "pending" : "done"}`}
                      disabled={!canToggle(t)}
                      onClick={() => run(() => toggleTask(t.id))}
                    >
                      {t.status === "Done" && "✓"}
                    </button>
                    <div className="grow">
                      <div className="title" style={{ fontWeight: 600 }}>
                        {t.title}
                      </div>
                      <div className="small muted">
                        {t.assigneeName} ·{" "}
                        <span
                          className={
                            t.status === "Pending" && isOverdue(t.dueDate)
                              ? "due-overdue"
                              : t.status === "Pending" && isToday(t.dueDate)
                                ? "due-today"
                                : ""
                          }
                        >
                          {t.status === "Done"
                            ? `Due ${formatDate(t.dueDate)}`
                            : relativeDay(t.dueDate)}
                        </span>
                      </div>
                    </div>
                    <StatusBadge value={t.priority} dot={false} />
                    {can("task:delete") && (
                      <button
                        className="btn btn-ghost btn-icon btn-sm"
                        aria-label="Delete task"
                        onClick={() =>
                          setConfirm({
                            title: "Delete this task?",
                            message: `“${t.title}” will be removed.`,
                            action: async () => {
                              await deleteTask(t.id);
                              toast.success("Task deleted");
                            },
                          })
                        }
                      >
                        <Trash2 size={15} />
                      </button>
                    )}
                  </div>
                ))
              )}
            </>
          )}

          {tab === "documents" && (
            <>
              <div className="panel-head">
                <h2>Documents</h2>
                {can("document:upload") && (
                  <>
                    <input ref={fileRef} type="file" hidden onChange={onFile} />
                    <Button
                      size="sm"
                      icon={Upload}
                      onClick={() => fileRef.current?.click()}
                      loading={busy}
                    >
                      Upload file
                    </Button>
                  </>
                )}
              </div>
              {client.documents.length === 0 ? (
                <EmptyState
                  title="No documents"
                  message="Attach contracts, invoices and proposals so the whole team can find them."
                />
              ) : (
                client.documents.map((d) => (
                  <div className="doc-row" key={d.id}>
                    <span className="type-dot">
                      <FileText size={16} />
                    </span>
                    <div className="grow">
                      <div className="truncate" style={{ fontWeight: 600 }}>
                        {d.name}
                      </div>
                      <div className="small muted">
                        {formatBytes(d.size)} · {d.uploadedByName} ·{" "}
                        {formatDate(d.uploadedAt)}
                      </div>
                    </div>
                    {can("document:delete") && (
                      <button
                        className="btn btn-ghost btn-icon btn-sm"
                        aria-label="Delete document"
                        onClick={() =>
                          setConfirm({
                            title: "Delete this document?",
                            message: `“${d.name}” will be removed.`,
                            action: async () => {
                              await deleteDocument(d.id);
                              toast.success("Document deleted");
                            },
                          })
                        }
                      >
                        <Trash2 size={15} />
                      </button>
                    )}
                  </div>
                ))
              )}
              <p
                className="small muted"
                style={{
                  padding: "12px 20px",
                  borderTop: "1px solid var(--border)",
                }}
              >
                Demo mode: file names are saved, file contents are not. Real
                uploads arrive with the backend.
              </p>
            </>
          )}
        </section>

        <aside className="stack" style={{ gap: 20 }}>
          <div
            className={`callout ${nextFollowUp ? (isOverdue(nextFollowUp) ? "late" : "") : "ok"}`}
          >
            <CalendarClock size={18} style={{ flex: "none", marginTop: 2 }} />
            <div>
              {nextFollowUp ? (
                <>
                  <b>
                    Next follow-up: {relativeDay(nextFollowUp).toLowerCase()}
                  </b>
                  <div>{formatDate(nextFollowUp)}</div>
                </>
              ) : (
                <b>No follow-up scheduled</b>
              )}
            </div>
          </div>

          <div className="panel">
            <div className="panel-head">
              <h2>Contact</h2>
            </div>
            <div className="panel-body info-list">
              <div>
                <span className="k">Email</span>
                <span className="v row" style={{ gap: 8 }}>
                  <Mail size={15} className="muted" />
                  {client.email ? (
                    <a href={`mailto:${client.email}`}>{client.email}</a>
                  ) : (
                    "—"
                  )}
                </span>
              </div>
              <div>
                <span className="k">Phone</span>
                <span className="v row" style={{ gap: 8 }}>
                  <Phone size={15} className="muted" />
                  {client.phone ? (
                    <a href={`tel:${client.phone.replace(/\s/g, "")}`}>
                      {client.phone}
                    </a>
                  ) : (
                    "—"
                  )}
                </span>
              </div>
              <div>
                <span className="k">Organization</span>
                <span className="v row" style={{ gap: 8 }}>
                  <Building2 size={15} className="muted" />
                  {client.org ? (
                    <Link to={`/organizations/${client.org.id}`}>
                      {client.org.name}
                    </Link>
                  ) : (
                    "—"
                  )}
                </span>
              </div>
              <div>
                <span className="k">Account owner</span>
                <span className="v row" style={{ gap: 8 }}>
                  <Avatar name={client.ownerName} size={22} />{" "}
                  {client.ownerName}
                </span>
              </div>
              <div>
                <span className="k">Client since</span>
                <span className="v">{formatDate(client.createdAt)}</span>
              </div>
            </div>
          </div>
        </aside>
      </div>

      {taskModal && (
        <Modal
          title={`Add task for ${client.name}`}
          onClose={() => setTaskModal(false)}
        >
          <TaskForm
            fixedClientId={id}
            users={users}
            canAssign={can("task:assign")}
            submitting={busy}
            onCancel={() => setTaskModal(false)}
            onSubmit={async (v) => {
              const ok = await run(
                () =>
                  createTask({
                    ...v,
                    clientId: id,
                    assigneeId: v.assigneeId || undefined,
                  }),
                "Task added",
              );
              if (ok) setTaskModal(false);
            }}
          />
        </Modal>
      )}

      {confirm && (
        <ConfirmDialog
          title={confirm.title}
          message={confirm.message}
          confirmLabel={confirm.confirmLabel}
          loading={busy}
          onClose={() => setConfirm(null)}
          onConfirm={async () => {
            const ok = await run(confirm.action);
            if (ok || confirm.confirmLabel) setConfirm(null);
          }}
        />
      )}
    </>
  );
}
