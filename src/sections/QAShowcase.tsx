import { motion } from 'framer-motion';
import { AlertTriangle, Bug, CheckCircle2, Clock, FlaskConical, Info, PauseCircle, ShieldCheck } from 'lucide-react';
import { apiTests, executionSummary, sampleBugs, sampleTestCases } from '@/data/testCases';
import { SectionTitle } from '@/components/SectionTitle';

const statusStyles: Record<string, string> = {
  Passed: 'bg-success/10 text-success border-success/30',
  Failed: 'bg-error/10 text-error border-error/30',
  Blocked: 'bg-warning/10 text-warning border-warning/30',
  'Not Executed': 'bg-neutral-500/10 text-neutral-400 border-neutral-500/30',
};

const statusIcons: Record<string, React.ReactNode> = {
  Passed: <CheckCircle2 size={13} aria-hidden />,
  Failed: <AlertTriangle size={13} aria-hidden />,
  Blocked: <PauseCircle size={13} aria-hidden />,
  'Not Executed': <Clock size={13} aria-hidden />,
};

const severityStyles: Record<string, string> = {
  Critical: 'bg-error/10 text-error border-error/30',
  Major: 'bg-warning/10 text-warning border-warning/30',
  Minor: 'bg-sky-500/10 text-sky-400 border-sky-500/30',
  Trivial: 'bg-neutral-500/10 text-neutral-400 border-neutral-500/30',
};

function Metric({ label, value, tone }: { label: string; value: string; tone: string }) {
  return (
    <div className="card-surface p-5 text-center">
      <p className={`font-display text-3xl font-bold ${tone}`}>{value}</p>
      <p className="muted mt-1 text-xs font-medium uppercase tracking-wider">{label}</p>
    </div>
  );
}

export function QAShowcase() {
  const passRate = Math.round((executionSummary.passed / executionSummary.total) * 100);
  const failRate = Math.round((executionSummary.failed / executionSummary.total) * 100);
  const blockedRate = Math.round((executionSummary.blocked / executionSummary.total) * 100);
  const notExecutedRate = Math.round((executionSummary.notExecuted / executionSummary.total) * 100);

  return (
    <section id="qa-showcase" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionTitle
          eyebrow="05 · QA SHOWCASE"
          title="QA Testing Showcase"
          description="A working demonstration of how I design tests, run executions and report defects."
        />

        <div className="mb-10 flex items-start gap-3 rounded-xl border border-accent/30 bg-accent/5 p-4">
          <Info size={18} className="mt-0.5 shrink-0 text-accent" aria-hidden />
          <p className="text-sm leading-relaxed text-neutral-300">
            All test cases, bug reports and execution results below are{' '}
            <strong className="text-accent">illustrative sample data</strong> created to demonstrate
            testing documentation practices — not records from a real client project.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
        >
          <h3 className="mb-4 flex items-center gap-2 font-display text-xl font-semibold">
            <FlaskConical size={20} className="text-accent" aria-hidden /> Execution dashboard
          </h3>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            <Metric label="Total" value={String(executionSummary.total)} tone="text-white" />
            <Metric label="Passed" value={String(executionSummary.passed)} tone="text-success" />
            <Metric label="Failed" value={String(executionSummary.failed)} tone="text-error" />
            <Metric label="Blocked" value={String(executionSummary.blocked)} tone="text-warning" />
            <Metric label="Not run" value={String(executionSummary.notExecuted)} tone="text-neutral-400" />
            <Metric label="Pass rate" value={`${passRate}%`} tone="text-accent" />
          </div>

          <div
            className="mt-4 flex h-4 w-full overflow-hidden rounded-full border border-ink-700/60"
            role="img"
            aria-label={`Execution breakdown: ${passRate}% passed, ${failRate}% failed, ${blockedRate}% blocked, ${notExecutedRate}% not executed`}
          >
            <div className="bg-success" style={{ width: `${passRate}%` }} />
            <div className="bg-error" style={{ width: `${failRate}%` }} />
            <div className="bg-warning" style={{ width: `${blockedRate}%` }} />
            <div className="bg-neutral-600" style={{ width: `${notExecutedRate}%` }} />
          </div>
          <div className="muted mt-2 flex flex-wrap gap-4 text-xs">
            <span className="inline-flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-success" aria-hidden /> Passed {passRate}%</span>
            <span className="inline-flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-error" aria-hidden /> Failed {failRate}%</span>
            <span className="inline-flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-warning" aria-hidden /> Blocked {blockedRate}%</span>
            <span className="inline-flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-neutral-600" aria-hidden /> Not executed {notExecutedRate}%</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
          className="mt-14"
        >
          <h3 className="mb-4 flex items-center gap-2 font-display text-xl font-semibold">
            <ShieldCheck size={20} className="text-accent" aria-hidden /> Sample test cases
          </h3>
          <div className="card-surface overflow-x-auto">
            <table className="w-full min-w-[820px] text-left text-sm">
              <thead>
                <tr className="border-b border-ink-700/60 text-xs uppercase tracking-wider text-neutral-400">
                  <th className="px-4 py-3 font-medium">ID</th>
                  <th className="px-4 py-3 font-medium">Scenario</th>
                  <th className="px-4 py-3 font-medium">Preconditions</th>
                  <th className="px-4 py-3 font-medium">Expected result</th>
                  <th className="px-4 py-3 font-medium">Priority</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {sampleTestCases.map((tc) => (
                  <tr key={tc.id} className="border-b border-ink-700/40 last:border-0 align-top">
                    <td className="px-4 py-3 font-mono text-xs text-accent">{tc.id}</td>
                    <td className="px-4 py-3 font-medium text-neutral-200">{tc.scenario}</td>
                    <td className="muted px-4 py-3 text-xs">{tc.preconditions}</td>
                    <td className="muted px-4 py-3 text-xs">{tc.expectedResult}</td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-flex rounded-md border px-2 py-0.5 text-[11px] font-semibold ${
                          tc.priority === 'High'
                            ? 'border-error/30 bg-error/10 text-error'
                            : tc.priority === 'Medium'
                              ? 'border-warning/30 bg-warning/10 text-warning'
                              : 'border-neutral-500/30 bg-neutral-500/10 text-neutral-400'
                        }`}
                      >
                        {tc.priority}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-[11px] font-semibold ${statusStyles[tc.status]}`}
                      >
                        {statusIcons[tc.status]} {tc.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        <div className="mt-14 grid gap-10 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="mb-4 flex items-center gap-2 font-display text-xl font-semibold">
              <Bug size={20} className="text-accent" aria-hidden /> Bug report examples
            </h3>
            <div className="space-y-4">
              {sampleBugs.map((bug) => (
                <article key={bug.id} className="card-surface p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs text-accent">{bug.id}</span>
                    <div className="flex gap-2">
                      <span className={`rounded-md border px-2 py-0.5 text-[11px] font-semibold ${severityStyles[bug.severity]}`}>
                        {bug.severity}
                      </span>
                      <span className="rounded-md border border-ink-600 bg-ink-700/40 px-2 py-0.5 text-[11px] font-semibold text-neutral-300">
                        {bug.status}
                      </span>
                    </div>
                  </div>
                  <h4 className="mt-2 font-semibold text-neutral-100">{bug.title}</h4>
                  <p className="muted mt-1.5 text-sm leading-relaxed">{bug.description}</p>
                  <div className="muted mt-3 space-y-1 text-xs">
                    <p className="font-medium text-neutral-300">Steps to reproduce:</p>
                    <ol className="ml-4 list-decimal space-y-0.5">
                      {bug.steps.map((step) => (
                        <li key={step}>{step}</li>
                      ))}
                    </ol>
                    <p className="pt-1"><span className="font-medium text-success">Expected:</span> {bug.expected}</p>
                    <p><span className="font-medium text-error">Actual:</span> {bug.actual}</p>
                  </div>
                </article>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h3 className="mb-4 flex items-center gap-2 font-display text-xl font-semibold">
              <FlaskConical size={20} className="text-accent" aria-hidden /> API testing examples
            </h3>
            <div className="space-y-4">
              {apiTests.map((test) => (
                <article key={test.endpoint + test.method} className="card-surface p-5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`rounded-md px-2 py-0.5 font-mono text-[11px] font-bold ${
                        test.method === 'GET'
                          ? 'bg-sky-500/15 text-sky-400'
                          : test.method === 'POST'
                            ? 'bg-success/15 text-success'
                            : 'bg-warning/15 text-warning'
                      }`}
                    >
                      {test.method}
                    </span>
                    <code className="font-mono text-sm text-neutral-200">{test.endpoint}</code>
                    <span
                      className={`ml-auto rounded-md border px-2 py-0.5 font-mono text-[11px] font-bold ${
                        test.passed
                          ? 'border-success/30 bg-success/10 text-success'
                          : 'border-error/30 bg-error/10 text-error'
                      }`}
                    >
                      {test.responseCode}
                    </span>
                  </div>
                  <pre className="mt-3 overflow-x-auto rounded-lg bg-ink-950/80 p-3 font-mono text-xs leading-relaxed text-neutral-300">
{`Request:  ${test.requestBody}
Response: ${test.responseBody}`}
                  </pre>
                  <p className="muted mt-2 text-xs">{test.validation}</p>
                </article>
              ))}
            </div>

            <h3 className="mb-4 mt-10 flex items-center gap-2 font-display text-xl font-semibold">
              <ShieldCheck size={20} className="text-accent" aria-hidden /> Selenium + TestNG sample
            </h3>
            <pre className="card-surface overflow-x-auto p-5 font-mono text-xs leading-relaxed text-neutral-300" role="img" aria-label="Selenium TestNG code sample">
{`@Test(priority = 1, description =
    "Verify login with valid credentials")
public void testValidLogin() {
    LoginPage login = new LoginPage(driver);
    dashboard = login.loginAs(VALID_USER, VALID_PASS);
    Assert.assertTrue(
        dashboard.isDisplayed(),
        "Dashboard should load after login");
    Assert.assertEquals(
        dashboard.welcomeMessage(),
        "Welcome back, tester!");
}`}
            </pre>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
