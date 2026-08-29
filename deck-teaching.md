# TEACHING LAYER

Adds the **Explanation** ("teach me") layer on top of `deck-source.md`, and defines the meeting-flow
cards. Numbered headings below match the card numbers in `deck-source.md`; any field given here
replaces the one in the source card. Edit freely and run `npm run deck`.

# MEETING FLOW

## Current state

**Explanation:**
Every conversation starts by finding out what they already have — Claude, Codex, Copilot, internal
tooling. You are not trying to find a gap yet. You are trying to get an accurate picture of today,
in their words, so that everything you say afterwards is anchored to their reality rather than a
generic pitch.

**Answer:**

> “Before I talk about Devin at all — what do you have in place today?”

**Remember:**
**Never pitch before you know the incumbent.**
Assume they already have something good. It makes the rest of the conversation credible.

**Redirect:**

> “Which teams are using it, and for what kind of work?”

**Why:**
You are establishing that you are here to understand their operating model, not to sell against a
competitor.

---

## Gap

**Explanation:**
Now you look for the engineering work that is still not getting done despite that investment. The
gap is never “they don't have AI.” It is the backlog behind the backlog: the migrations, the test
debt, the CVEs, the modernization nobody has capacity for.

**Answer:**

> “With all of that in place, what's still not getting done?”

**Remember:**
**Find the work, not the tool gap.**

**Redirect:**

> “What keeps getting pushed to next quarter?”

**Why:**
Move from a tooling conversation to a capacity conversation.

---

## Consequence

**Explanation:**
A gap only matters if it costs them something. This is the “so what” step: roadmap displacement,
security exposure, growing tech debt, slower releases, spend. If you skip this, the rest of the
conversation has no urgency and no budget attached to it.

**Answer:**

> “What does that cost you — in roadmap, risk, or spend?”

**Remember:**
**No consequence, no deal.**

**Redirect:**

> “What has that already caused this year?”

**Why:**
Attach a business cost to the gap so the work becomes worth funding.

---

## Required capabilities

**Explanation:**
Instead of listing features, you ask what would have to be true for that work to get done. They
will describe things like context, repeatability, parallelism, orchestration, review, economics and
governance — in their own words. Those words become your map into the platform.

**Answer:**

> “What would have to change for that work to actually get done?”

**Remember:**
**Let them write your requirements list.**
Context · repeatability · parallelism · orchestration · review · economics · governance.

**Redirect:**

> “Which of those is furthest from where you are today?”

**Why:**
They state the requirements, so the product mapping later feels like their idea.

---

## Devin

**Explanation:**
Only now do you map what they said to the platform: comprehension → DeepWiki, scoping → Ask Devin,
context → Knowledge, procedure → Playbooks, volume → Managed Devins, review → Devin Review, cost →
Fusion. You are answering their stated requirements, one by one, not touring the product.

**Answer:**

> “Here's how each of those maps to what we do.”

**Remember:**
**Map to their words, in their order.**

**Redirect:**

> “Which of those matters most to test first?”

**Why:**
Turns a demo into an answer to the requirements they just gave you.

---

## Proof

**Explanation:**
Case studies are supporting evidence, not proof. Real proof is Devin doing their work, on their
codebase, on a workload they already care about. Getting to a defined pilot is the actual goal of
the meeting.

**Answer:**

> “Let's test it on your work.”

**Remember:**
**Their repo beats our benchmark.**

**Redirect:**

> “What workload is representative enough that success would change your view?”

**Why:**
Move from believing a claim to running an experiment.

---

## Metrics

**Explanation:**
Agree how the pilot will be judged before it starts, or someone will judge it on vibes. The five
that matter: completion, elapsed time, human attention required, quality, and cost.

**Answer:**

> “Completion, time, human attention, quality, cost — which of those decides it?”

**Remember:**
**Finish. Fast. Human. Good. Cheap.**

**Redirect:**

> “Who else has to agree with those numbers?”

**Why:**
Aligns evaluation to buying criteria before the evidence exists.

---

## Expansion

**Explanation:**
One successful PR proves capability. Repeated accepted work with bounded human intervention proves
capacity — and capacity is what gets budget. Your closing move is always to point at the second,
larger workload.

**Answer:**

> “One PR is capability. Fifty repeatable ones with bounded intervention is capacity.”

**Remember:**
**Capability → capacity.**

**Redirect:**

> “If this works, what's the next workload behind it?”

**Why:**
Frames the pilot as the start of a program rather than a test.

---

# CARD OVERRIDES

## 1

**Explanation:**
Every engineering organization has a fixed amount of high-value human capacity, and it is split
between building what's next and maintaining everything that already exists. The backlog is not
short of ideas — it is short of people. So the interesting question is never “can AI write code?”
It is “which work can come off the human queue entirely?”

---

## 2

**Explanation:**
Most tools help a person write code. Devin does the loop a person would do: read the codebase, work
in a real development environment, make the change, build it, run the tests, debug what broke, and
hand back something reviewable. The point of describing the loop is to find out which parts of it
their engineers are still personally driving.

---

## 3

**Explanation:**
Lines of code, tokens and “AI adoption” are all easy to measure and none of them are the value.
The value is accepted engineering work per unit of human attention and cost — work that made it
through review and shipped. If a customer measures usage instead, they will be unable to tell a
successful agent program from an expensive one.

---

## 4

**Front:**
“We already have Claude Code. Why Devin?”

**Explanation:**
This is not an objection to fight. Claude Code is very capable, and if you answer “well, Devin is
autonomous” you lose credibility, because Claude Code is agentic too. Instead distinguish levels of
value: (1) AI helps an individual engineer, (2) the engineer delegates meaningful tasks, (3)
successful methods become repeatable across teams, (4) large workloads are decomposed and
parallelized, (5) context, environment, governance, review and economics become an organizational
system. Your job is to work out how far along they actually are.

**Answer:**

> “I'd expect Claude Code to be working well for strong developers. The question I'd want to understand is what you've actually been able to remove from the human execution queue, and whether those successes are repeatable across the organization.”

**Remember:**
**Do not compete model-to-model.** Claude may be fantastic intelligence. Your Devin thesis is:
intelligence + context + orchestration + environment + repeatability + review + economics.

**Redirect:**

> “What classes of work have engineers genuinely stopped doing themselves?”

Follow-up:

> “And when one developer figures out a great agent workflow, how does the rest of the organization inherit it?”

**Why:**
Move them from “our engineers love Claude” to “developer satisfaction and organizational capacity
are related but different outcomes.” That opens bridges into Knowledge, Playbooks, Managed Devins,
Review and Fusion.

---

## 5

**Explanation:**
Long-running autonomy is no longer a differentiator — assume the competitor has it. What is still
hard is making a good outcome repeatable: the same task, done the same way, by someone who is not
the power user who figured it out, under governance the organization accepts. Capability sits with
the model; the operating model sits with the platform.

---

## 6

**Explanation:**
Codex is a serious agent platform, and pretending it is autocomplete will cost you the room. The
useful comparison is never a feature checklist; it is their actual workload — how much human
scoping, supervising and reconciling is still required for a task to finish.

---

## 7

**Explanation:**
Running several agents at once is becoming table stakes. The hard part is everything around it:
deciding what can run independently, splitting the work, handling the sessions that fail,
reconciling outputs, and reviewing the result. Today a senior engineer does all of that by hand,
and that cost is invisible in most agent ROI models.

---

## 8

**Explanation:**
Copilot is deployed nearly everywhere, and arguing against Microsoft distribution is a losing
position. Agree with the investment, then ask the only question that matters: with Copilot broadly
deployed, what is still sitting in the backlog? The remaining work is your opportunity.

---

## 9

**Explanation:**
At demo level every vendor now looks identical, because every demo is a happy path. Operationally
they diverge fast: completion rate, how much intervention was needed, quality of the output,
whether it is repeatable, whether it scales, and what it cost. Asking them what would have to be
materially better makes the buyer define your differentiation criteria for you.

---

## 10

**Front:**
What is Devin Fusion, and why does it matter?

**Explanation:**
A software-engineering task isn't one uniform reasoning problem. At different moments the agent
might be making a difficult architectural decision, searching through files, changing repetitive
code, running commands, debugging something unexpected, or summarizing results. You don't
necessarily need the most expensive frontier model doing every one of those jobs.

Fusion is Cognition's multi-model architecture: a stronger frontier agent retains responsibility for
the hard reasoning while lower-cost intelligence handles appropriate parts of the workload.

The important idea isn't merely “Devin uses multiple models.” It's: can you preserve high-end
performance while lowering the compute cost required to complete the engineering task? That becomes
increasingly important when you multiply agent usage across thousands of engineering tasks.

**Answer:**

> “Fusion is Devin's multi-model architecture. Rather than treating every step of an engineering task as if it requires the same model, Cognition can apply frontier intelligence where it's most valuable and lower-cost intelligence where appropriate. The goal is better price-performance at the completed-task level.”

**Remember:**
**Senior engineer + capable junior.** The senior stays responsible for the hard calls. The junior
shouldn't be doing nothing just because the senior is present.

**Connects to:** Fusion → ACUs/economics → cost per accepted outcome.

**Redirect:**

> “How are you thinking about agent economics today — model/token cost, or the total cost of getting an engineering task successfully completed?”

**Why:**
Move them from “Claude tokens are cheap / we already negotiated a big model contract” to “the
relevant economic question is total compute + retries + human steering + review + rework per
accepted outcome.”

---

## 11

**Explanation:**
The reason Fusion is hard is that cheap intelligence is fine right up until the moment the task
gets difficult — and then quality collapses in a way that costs far more than the model savings.
Getting price-performance right means using cheaper models without losing the ability to escalate
when the work turns hard.

---

## 12

**Explanation:**
Task difficulty is not knowable up front. A one-line change turns out to touch a shared interface;
a config tweak surfaces a broken test nobody understands. Because complexity binds late, routing
has to be dynamic — decided during execution, not assigned at the start.

---

## 13

**Explanation:**
The number is “up to roughly 60% lower cost at similar frontier-level performance,” on Cognition's
updated FrontierCode benchmark. Say it carefully: “up to,” and “on our benchmark.” Overstating a
benchmark is the fastest way to lose a technical buyer, and the number is strong enough without
help.

---

## 14

**Explanation:**
Model leadership changes every few months. If a customer wires their engineering operating model
directly to whichever model is best this quarter, they will be re-platforming continually. The
durable asset is the harness around the model — context, environment, orchestration, review — which
is exactly what survives a model change.

---

## 15

**Front:**
What are Managed Devins? Why is multi-agent important?

**Explanation:**
Imagine a company needs to remediate the same vulnerability across 200 services. A single great
coding agent could fix them one after another. That's useful — but still relatively serial.

The bigger opportunity is to understand the full workload, break it into independent work packages,
assign those packages to multiple agents, run them simultaneously, monitor failures, reconcile
outputs, and review the resulting work.

That's not simply “having lots of agents.” That's orchestration. And this is where agent economics
become fundamentally different from human labor: 20 agent-hours can occur during one elapsed human
hour if the work is cleanly parallelizable.

**Answer:**

> “Managed Devins allow a coordinator to break a larger workload into independent pieces and supervise multiple Devin sessions working concurrently. That's where Devin starts moving from individual task automation toward engineering capacity.”

**Remember:**
**Manager Devin + worker Devins.** Parallelism converts time savings into capacity. But also:
**more agents ≠ automatically more productivity** — work must be sliceable and independently
verifiable.

**Redirect:**

> “Where do you have a body of engineering work that could realistically be split into 20, 50 or 100 independent tasks?”

Then:

> “And who coordinates that work today?”

**Why:**
Move them from “Codex/Claude can run multiple agents too” to “yes — but orchestration itself
consumes engineering judgment. How much of that burden can the platform absorb?”

---

## 16

**Explanation:**
“Coordinator” sounds abstract, so make it concrete: it scopes the work, launches child sessions,
watches progress, sends corrections, tracks consumption, kills sessions that have gone wrong, and
compiles the results. Every one of those jobs is currently done by a senior engineer with twenty
browser tabs open — that is the hidden cost you are surfacing.

---

## 17

**Explanation:**
Human engineering capacity is serial because people are serial. Agent capacity isn't: twenty
agent-hours of execution can happen inside one elapsed human hour. Once execution is decoupled from
human hours, the constraint moves to how much work can be defined and reviewed — a completely
different production model.

---

## 18

**Explanation:**
Say this part out loud, because it buys you credibility for everything else. Parallel agents fail
when tasks are tightly coupled, ambiguous, prone to conflicting edits, or impossible to verify
independently. Good multi-agent workloads look like: same pattern, many places, clear definition of
done.

---

## 19

**Explanation:**
The mental image most people have is one engineer plus one AI assistant. The direction of travel is
a team of humans supervising a fleet of agents working on shared code. That changes planning,
branching, review and standards — it's an operating-model change, not a tool rollout.

---

## 20

**Explanation:**
Giving every developer a capable model is now easy. Coordinating agent work across teams, keeping
it consistent, and not depending on a handful of AI power users is hard. Ask where their current
agent success depends on specific individuals — that dependency is the ceiling on their capacity.

---

## 21

**Front:**
What is DeepWiki, and why does it matter?

**Explanation:**
Developers don't spend all day writing code. A surprisingly large part of engineering work is
“what the hell is going on in this codebase?” — especially in a large enterprise, where code may be
10+ years old, the original author may be gone, documentation may be stale, systems call other
systems, and nobody knows exactly where the business logic lives.

Before an engineer can change three lines of code, they may spend hours understanding the
surrounding system. DeepWiki indexes and organizes the repository into something much easier for
humans and agents to explore and understand.

So it attacks comprehension time, not merely code-generation time.

**Answer:**

> “DeepWiki is essentially an automatically generated map of the codebase. It helps both engineers and agents understand unfamiliar systems, architecture and relationships before they start changing anything.”

**Remember:**
**DeepWiki = map.** And: DeepWiki → understand · Ask Devin → investigate/scope · Devin → execute.

**Redirect:**

> “How much time do your engineers spend just understanding unfamiliar or legacy code before they can safely make the change?”

**Why:**
Move them from “our bottleneck isn't typing code” to “exactly — there are other sources of
engineering capacity loss that the broader Devin platform addresses.” This gives you credibility
because you're agreeing with them.

---

## 22

**Explanation:**
The insight to internalize: finding the two lines to change is often harder than changing them.
Comprehension time is invisible in every productivity metric, doesn't show up in story points, and
is the single biggest tax on working in a legacy estate. Naming it out loud usually gets a nod from
the engineering leader in the room.

---

## 23

**Explanation:**
Ask Devin is the investigation step between reading the map and doing the work: interrogate the
codebase, trace an issue, and scope a change well enough that it can be handed off. That scoping is
almost always done by your scarcest engineers, which is why it is worth asking about.

---

## 24

**Explanation:**
DeepWiki is the map; Ask Devin is the guide who walks you through it and answers questions. The
reason to separate them in the conversation is diagnostic: some customers can't find what they
already know (a map problem), others can't turn what they know into an executable task (a scoping
problem).

---

## 25

**Explanation:**
Knowledge is the organizational context an agent needs to behave like someone who works there:
standards, internal tooling, architecture, testing conventions, recurring gotchas, deployment
rules. Without it, agent quality depends on whichever human remembered to paste the right context
into the prompt.

---

## 26

**Front:**
What are Playbooks?

**Explanation:**
Think about your best engineer figuring out exactly how to prompt an agent to perform a tricky Java
migration. They learn which files to inspect first, which dependency to update first, which tests
matter, what common failures occur, and how to fix them.

If that expertise stays in their head or chat history, the organization hasn't really learned
anything. A Playbook captures the procedure so the pattern can be reused.

This is important because enterprise AI value doesn't come from having 5 brilliant AI power users.
It comes from turning what those people learn into repeatable organizational capability.

**Answer:**

> “Playbooks are reusable procedures for recurring engineering work. They help convert a successful one-off agent workflow into something teams can repeat consistently.”

**Remember:**
**Knowledge = what Devin should know. Playbook = how Devin should do the work.**

**Redirect:**

> “When one of your strongest developers figures out how to get Claude or Codex to perform a task really well, how does everyone else inherit that learning?”

**Why:**
Move them from individual agent skill to institutionalized agent capability.

---

## 27

**Explanation:**
Know vs do. Knowledge is context the agent carries into any task; a Playbook is the procedure for
one recurring task. Diagnose which is missing before pitching both — a team with great context and
no procedure has a very different problem from one with neither.

---

## 28

**Explanation:**
A Devbox is the isolated virtual machine where the work actually happens: the repo, a shell, a
browser, the build tooling, the dependencies. It matters because an enormous share of agent
failures are not reasoning failures — they are environment failures. The agent couldn't build, run
the tests, or reach a dependency.

---

## 29

**Explanation:**
Two different questions hide inside “where does our code go?” The brain is where reasoning happens;
the Devbox is where code is executed. Separating them lets a security conversation get specific
about which boundary they actually care about, rather than staying at “AI and our source code.”

---

## 30

**Front:**
Why does Devin Review matter if the agent already writes good code?

**Explanation:**
Suppose agents suddenly generate 5x more PRs. Amazing? Not necessarily. Every PR still requires
some combination of understanding, judgment, security review, approval and merge. Senior engineers
are often already scarce.

So if AI creates 5x more code but human review takes 5x more effort, you've simply moved the
bottleneck downstream. This is why Review is strategically connected to the entire Devin thesis.

**Answer:**

> “As agentic development scales, the bottleneck increasingly shifts from producing code to reviewing it. Devin Review is designed to help scale that human judgment layer alongside agent execution.”

**Remember:**
**Generation scales supply. Review scales judgment.** And: **moved bottleneck ≠ created capacity.**

**Redirect:**

> “If agent-generated PR volume doubled tomorrow, what would happen to your senior review queue?”

**Why:**
You want them to realize their existing Claude/Codex success may actually create a new capacity
constraint. That gives Devin Review a strategic reason to exist rather than feeling like an add-on.

---

## 31

**Explanation:**
This is the ROI argument, and it is the one CFO-adjacent buyers actually respond to: net capacity
is created only when the whole path — produce, verify, review, merge — gets cheaper in human
attention. Measuring only coding time makes an agent program look better than it is.

---

## 32

**Explanation:**
Migrations are the ideal first workload because they have the shape agents are good at: the same
pattern repeated across many files or services, a clear definition of done, and tests that tell you
whether it worked. They are also the work organizations perpetually defer, so there is a real
backlog waiting.

---

## 33

**Explanation:**
A Java version upgrade sounds like changing a number. In practice it touches APIs, transitive
dependencies, frameworks, build tooling, tests and runtime behaviour — across every application in
the estate. That is why it stalls: it is an ecosystem upgrade multiplied by the number of services.

---

## 34

**Explanation:**
A CVE is unplanned work at scale: one vulnerability can force mandatory remediation across a
hundred repositories at once, on a deadline. Ask what actually happens operationally — you'll hear
about tiger teams, dropped roadmap work and weekend patching, which is exactly the pain a fleet of
agents addresses.

---

## 35

**Explanation:**
Test coverage is the classic important-but-never-urgent workload: everyone agrees it matters, it
never wins against feature delivery, and the debt compounds. It's a good agent workload because the
definition of done is objective and machine-verifiable.

---

## 36

**Explanation:**
6–12x efficiency applies to appropriate work classes — repetitive, decomposable, verifiable work —
not to engineers in general. Said carelessly (“your engineers get 12x faster”) it destroys
credibility with anyone technical. Said carefully, it invites them to find the workload where a
multiple like that would actually change the economics.

---

## 37

**Explanation:**
Nubank is the flagship proof: a large legacy ETL migration, with roughly 8–12x engineering
efficiency and 20x+ cost savings on the delegated scope. The reason it worked is the shape of the
work — massive, repetitive modernization — so the useful move is to ask what they have that is
analogous.

---

## 38

**Explanation:**
The 40-minutes-to-10-minutes number is a workflow example, not a service level. What it actually
demonstrates is the effect of repeatability: once the first few examples are tuned, every
subsequent instance of the same pattern gets faster and cheaper.

---

## 39

**Explanation:**
Function coverage from roughly 29% to 57% in under ten minutes, in a Cognition tutorial on an
example application. Frame it as illustrative rather than typical — its value in a conversation is
to make “work with an objective definition of done” concrete.

---

## 40

**Explanation:**
The developer is not asking whether the technology is impressive. They are asking whether it will
save them work or hand them a pile of plausible-looking code to babysit. Adoption dies here if
they don't trust the output, no matter who signed the contract.

---

## 41

**Explanation:**
The VP Engineering lives in queues: backlog, cycle time, review load, escaped defects, team
adoption. The most useful question you can ask is where work piles up despite having good engineers
and good tooling — the queue is where the capacity constraint shows itself.

---

## 42

**Explanation:**
The CTO is thinking about leverage and the roadmap: modernization that never happens, velocity, and
the economics of engineering. Ask what they'd do with 20% more capacity and they will describe
their strategic priorities before you have pitched anything.

---

## 43

**Explanation:**
The CIO owns whether this can be operated at enterprise scale: deployment, identity, networking,
integrations, governance, standardization and cost. Their objection is rarely “does it work?” — it
is “can I run this across the organization without creating a mess?”

---

## 44

**Explanation:**
CISOs think in blast radius: what can it see, what can it do, where does it execute, what can it
authorize, and what is auditable. Generic reassurance (“it's secure, it's SOC 2”) makes them
suspicious. Asking which boundary matters most turns a vague fear into a specific technical
requirement you can answer.

---

## 45

**Front:**
“Our developers can do this faster/better.”

**Explanation:**
They're probably right. And that doesn't defeat Devin's value proposition.

Jamie Dimon probably has people capable of manually reconciling spreadsheets. The question is
whether that's where their scarce human capacity should go.

For engineering, the real economic calculation is: what is the opportunity cost of having this
engineer personally perform this task?

**Answer:**

> “I would hope your engineers can do it better. The question isn't whether they can. It's whether this is the highest-value use of the engineers you have.”

**Remember:**
**Can → should.** Never argue AI > engineer. Argue engineer attention > commodity task.

**Redirect:**

> “What would those engineers be doing instead if this work came off their plate?”

**Why:**
Move from task performance comparison to opportunity cost and capacity allocation. That's where the
CTO cares.

---

## 46

**Explanation:**
“Too complex” is never one objection — it's a bundle. Underneath it is usually architecture,
proprietary tooling, environment setup, dependency hell, missing documentation or security
boundaries. Your job is to unbundle it, because each of those is a testable requirement and some of
them are things Devin is specifically built for.

---

## 47

**Explanation:**
Agents do hallucinate — conceding that is what makes the rest credible. The point is that we don't
judge human engineers by whether they can write something wrong; we judge whether the work survives
build, tests, CI and review. Hold agent output to the same verification bar rather than demanding
perfection.

---

## 48

**Front:**
“Coding isn't our bottleneck.”

**Explanation:**
This is potentially a gift. Devin isn't only a code-generation story, so agree and ask where the
constraint actually sits. Then map their answer:

understanding code → DeepWiki · scoping work → Ask Devin · missing organizational context →
Knowledge · repetitive execution → Devin · large volumes → Managed Devins · inconsistent agent
processes → Playbooks · review → Devin Review · model cost → Fusion.

Suddenly the “objection” has helped you discover which part of the platform is relevant.

**Answer:**

> “I agree. Where is the bottleneck?”

Stop there.

**Remember:**
This is one of your best questions. Do not over-answer it.

**Redirect:**
Whatever they say becomes your next discovery branch.

**Why:**
Move from “Devin is a coding robot” to “Devin addresses multiple constraints across the engineering
work system.”

---

## 49

**Explanation:**
“Security will never approve it” is a placeholder for something specific: source-code processing,
credential handling, network egress, data retention, agent permissions, or authority in production.
Until you know which, you cannot answer — and guessing at the wrong one makes you look evasive.

---

## 50

**Explanation:**
They could build it. Plenty of platform teams have started. The honest framing is which layer they
want to own permanently: model routing, orchestration, environments, evaluation and review
infrastructure all need continuous maintenance, and none of it is their differentiated product.

---

## 51

**Explanation:**
A pilot designed to produce one impressive PR proves nothing you can expand on. It should prove
that a whole class of work can be completed repeatedly at acceptable quality, speed, human
intervention, review effort and cost. Design that in before the pilot starts, not after.

---

## 52

**Explanation:**
Completion, elapsed time, human intervention/review, quality, cost. Agree them up front and get
them written down, because whoever defines the success metrics effectively decides the outcome of
the evaluation.

---

## 53

**Explanation:**
One PR proves capability — that the thing can work once. Fifty repeatable successful outcomes with
bounded human intervention start proving capacity — that the organization can rely on it. Budget
follows capacity, not capability.

---

## 54

**Explanation:**
Competitor capabilities change monthly, and bluffing about them is how you lose a technical
audience permanently. Saying you don't want to misrepresent them costs you nothing and buys trust —
then move the conversation back to their experience, which is the ground you actually want to be
on.

---

## 55

**Explanation:**
Same principle for architecture questions: don't invent implementation detail. Find out whether the
question is really about performance, security or data boundaries, and you'll usually discover the
answer they need is simpler than the one you were about to guess at.

---

## 56

**Explanation:**
“Can Devin do X?” is a trap in both directions — yes sets an expectation you may not control, no
ends a conversation early. Turn it into an outcome definition: what does successfully completing X
actually involve here, and how would you know it worked?

---

## 57

**Explanation:**
When a question comes out of nowhere, don't improvise a product answer. Go back to the business
problem: what is the concern underneath the question? That single move rescues almost any moment
where you're on unfamiliar ground.

---
