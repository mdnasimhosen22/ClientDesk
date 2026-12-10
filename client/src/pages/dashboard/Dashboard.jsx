import { CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { getDashboard } from "../../api/dashboard.api";
import { completeFollowUp, reopenFollowUp } from "../../api/interaction.api";
import Button from "../../components/common/Button";
import Loader, { ErrorState } from "../../components/common/Loader";
import { TYPE_ICON } from "../../components/forms/InteractionForm";
import { useToast } from "../../context/ToastContext";
import useAuth from "../../hooks/useAuth";
import useFetch from "../../hooks/useFetch";
import {
  diffDays,
  formatDate,
  greeting,
  relativeDay,
} from "../../utils/formatDate";

function FollowUpRow({ item, tone, onDone }) {
  const Icon = TYPE_ICON[item.type];
  return (
    <div className="followup">
      <span className={`type-dot ${tone}`}>
        <Icon size={16} />
      </span>
      <div className="body">
        <Link to={`/clients/${item.clientId}`}>{item.clientName}</Link>
        <span className="muted small"> · {item.orgName}</span>
        <p>{item.summary}</p>
      </div>
      <div style={{ textAlign: "right" }}>
        <div
          className={
            tone === "late"
              ? "due-overdue small"
              : tone === "today"
                ? "due-today small"
                : "muted small"
          }
        >
          {relativeDay(item.followUpDate)}
        </div>
        <Button
          variant="secondary"
          size="sm"
          style={{ marginTop: 6 }}
          onClick={() => onDone(item)}
        >
          Mark done
        </Button>
      </div>
    </div>
  );
}

export default function Dashboard() {
  const { user } = useAuth();
  const toast = useToast();
  const { data, error, reload } = useFetch(getDashboard, []);

  if (error) return <ErrorState message={error} onRetry={reload} />;
  if (!data) return <Loader />;

  const { counts, followUps, weekly, recent, myTasks } = data;
  const overdue = followUps.filter((f) => diffDays(f.followUpDate) < 0);
  const today = followUps.filter((f) => diffDays(f.followUpDate) === 0);
  const upcoming = followUps.filter((f) => diffDays(f.followUpDate) > 0);
  const needAttention = overdue.length + today.length;

  const done = async (item) => {
    try {
      // await completeFollowUp(item.id);
      // toast.success('Follow-up marked as done');
      // reload();
      await completeFollowUp(item.id);
      toast.success("Follow-up marked as done", {
        actionLabel: "Undo",
        duration: 7000,
        onAction: async () => {
          try {
            await reopenFollowUp(item.id);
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

  const bar = (n, color) => ({ flex: Math.max(n, 0), background: color });

  return (
    <>
      <div className="page-header">
        <div>
          <h1>
            {greeting()}, {user.name.split(" ")[0]}
          </h1>
          <p>
            {needAttention === 0
              ? "No follow-ups are due today. Nice and clear."
              : `${needAttention} follow-up${needAttention > 1 ? "s" : ""} need${needAttention > 1 ? "" : "s"} your attention today.`}
          </p>
        </div>
      </div>

      <div className="dash-grid">
        <div className="stack" style={{ gap: 20 }}>
          <section className="panel">
            <div className="panel-head">
              <h2>Follow-ups</h2>
              <span className="muted small">Next 7 days</span>
            </div>
            {followUps.length === 0 ? (
              <div className="empty">
                <h3>Nothing to follow up on</h3>
                <p>
                  When you log an interaction with a follow-up date, it will
                  show up here.
                </p>
              </div>
            ) : (
              <>
                {overdue.length > 0 && (
                  <>
                    <div className="followup-group-title">
                      Overdue ({overdue.length})
                    </div>
                    {overdue.map((f) => (
                      <FollowUpRow
                        key={f.id}
                        item={f}
                        tone="late"
                        onDone={done}
                      />
                    ))}
                  </>
                )}
                {today.length > 0 && (
                  <>
                    <div className="followup-group-title">
                      Today ({today.length})
                    </div>
                    {today.map((f) => (
                      <FollowUpRow
                        key={f.id}
                        item={f}
                        tone="today"
                        onDone={done}
                      />
                    ))}
                  </>
                )}
                {upcoming.length > 0 && (
                  <>
                    <div className="followup-group-title">
                      Coming up ({upcoming.length})
                    </div>
                    {upcoming.map((f) => (
                      <FollowUpRow key={f.id} item={f} tone="" onDone={done} />
                    ))}
                  </>
                )}
              </>
            )}
          </section>

          <section className="panel">
            <div className="panel-head">
              <h2>Interactions per week</h2>
              <span className="muted small">Last 6 weeks</span>
            </div>
            <div
              className="panel-body"
              style={{ height: 250, color: "var(--text-muted)" }}
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={weekly}
                  margin={{ top: 8, right: 4, left: -22, bottom: 0 }}
                >
                  <CartesianGrid
                    vertical={false}
                    stroke="currentColor"
                    strokeOpacity={0.18}
                  />
                  <XAxis
                    dataKey="label"
                    tickLine={false}
                    axisLine={false}
                    tick={{ fill: "currentColor", fontSize: 12 }}
                  />
                  <YAxis
                    allowDecimals={false}
                    tickLine={false}
                    axisLine={false}
                    tick={{ fill: "currentColor", fontSize: 12 }}
                  />
                  <Tooltip
                    cursor={{ fill: "currentColor", fillOpacity: 0.08 }}
                    formatter={(v) => [v, "Interactions"]}
                    labelFormatter={(l) => `Week of ${l}`}
                    contentStyle={{
                      borderRadius: 8,
                      border: "1px solid var(--border)",
                      background: "var(--surface)",
                      color: "var(--text)",
                    }}
                  />
                  <Bar
                    dataKey="count"
                    fill="#2a9d9b"
                    radius={[4, 4, 0, 0]}
                    maxBarSize={44}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </section>
        </div>

        <div className="stack" style={{ gap: 20 }}>
          <section className="panel">
            <div className="panel-head">
              <h2>Client base</h2>
              <Link to="/clients" className="small">
                View all
              </Link>
            </div>
            <div className="panel-body">
              <div
                className="row"
                style={{ alignItems: "baseline", marginBottom: 14 }}
              >
                <span className="big-num">{counts.total}</span>
                <span className="muted">
                  clients across {counts.organizations} organizations
                </span>
              </div>
              <div className="statbar" aria-hidden="true">
                <span style={bar(counts.Active, "var(--success)")} />
                <span style={bar(counts.Potential, "#d9a03a")} />
                <span style={bar(counts.Inactive, "var(--border-strong)")} />
              </div>
              <div className="legend">
                <div>
                  <span>
                    <i style={{ background: "var(--success)" }} />
                    Active
                  </span>
                  <b>{counts.Active}</b>
                </div>
                <div>
                  <span>
                    <i style={{ background: "#d9a03a" }} />
                    Potential
                  </span>
                  <b>{counts.Potential}</b>
                </div>
                <div>
                  <span>
                    <i style={{ background: "var(--border-strong)" }} />
                    Inactive
                  </span>
                  <b>{counts.Inactive}</b>
                </div>
              </div>
            </div>
          </section>

          <section className="panel">
            <div className="panel-head">
              <h2>Your open tasks</h2>
              <Link to="/tasks" className="small">
                {counts.pendingTasks} open
                {counts.overdueTasks > 0
                  ? ` · ${counts.overdueTasks} overdue`
                  : ""}
              </Link>
            </div>
            {myTasks.length === 0 ? (
              <div className="empty" style={{ padding: 32 }}>
                <CheckCircle2 size={22} />
                <p style={{ marginTop: 8 }}>All caught up.</p>
              </div>
            ) : (
              myTasks.map((t) => (
                <div className="mini-task" key={t.id}>
                  <div className="grow">
                    <div className="truncate" style={{ fontWeight: 600 }}>
                      {t.title}
                    </div>
                    <Link to={`/clients/${t.clientId}`} className="small muted">
                      {t.clientName}
                    </Link>
                  </div>
                  <span
                    className={`small ${diffDays(t.dueDate) < 0 ? "due-overdue" : diffDays(t.dueDate) === 0 ? "due-today" : "muted"}`}
                  >
                    {relativeDay(t.dueDate)}
                  </span>
                </div>
              ))
            )}
          </section>

          <section className="panel">
            <div className="panel-head">
              <h2>Recent activity</h2>
            </div>
            {recent.map((i) => {
              const Icon = TYPE_ICON[i.type];
              return (
                <div className="mini-task" key={i.id}>
                  <span className="type-dot">
                    <Icon size={16} />
                  </span>
                  <div className="grow">
                    <div className="truncate">
                      <Link
                        to={`/clients/${i.clientId}`}
                        style={{ color: "var(--text)", fontWeight: 600 }}
                      >
                        {i.clientName}
                      </Link>
                    </div>
                    <div className="small muted truncate">
                      {i.type} · {formatDate(i.date)} · {i.userName}
                    </div>
                  </div>
                </div>
              );
            })}
          </section>
        </div>
      </div>
    </>
  );
}
