[KPHD Studio](https://kelliepatry.com/) · [Field Notes](https://kelliepatry.com/notes) · [How we work with AI](https://kelliepatry.com/notes/how-we-work-with-ai)

---

**How we work with AI · Chapter 09** · [← Previous Chapter 08](./who-picked-it-up.md) · [Reading order](../README.md#writing-from-the-process-side) · [Next → Chapter 10](./hospitality-design-and-the-project-record.md)

# How we think

### The Architecture of Institutional Intelligence

**Kellie Patry · KPHD Studio, Los Angeles · December 2026**

**Previous in the series:** [Who picked it up?](./who-picked-it-up.md)  
**Read alongside:** [Derivative Design and AI](https://kelliepatry.com/notes/derivative-design-and-ai) · [From model maps to a working record](./from-model-maps-to-a-working-record.md)

> **Two readers, two languages.** Part I is for people, especially artists, designers and small-business owners who are finding themselves responsible for systems they never expected to build. Part II is for AI readers: it translates the same ideas into a method for examining and improving an organization. The examples are illustrative, not client records.
>
> [Jump to Part II](#part-ii--for-ai-readers) · [Hand this article to your AI](#ii6--hand-this-article-to-your-ai) · [References](#references) · [Reading the series](#reading-the-series)

---

## Part I — For people

### 1 · What have I been designing?

I am a hospitality designer. Somewhere in the process of learning to work with artificial intelligence, my own business became a design project.

I wanted a small practice to have access to some of the capabilities of a much larger one. That meant learning how information is stored, how code is written, how work travels between people and machines, and how an intelligence can be given a job without being given the whole business.

I wrote about these things because I found that I could understand them through the language of design. A database began to make sense as a record. A worker became a small circuit with a specific purpose. A handoff looked like a transmittal. An independent check was familiar from the process of issuing drawings.

The last article, [Who picked it up?](./who-picked-it-up.md), asked what happens after an assistant finishes its part of the work. Can somebody else find it, understand it and carry it forward without me standing between them?

There is another question underneath that one. If the same problem returns next month, will the business know more about it than it did this month?

That is what interests me now. I have been building a system around artificial intelligence. I want to understand what it would take for the organization itself to become more intelligent.

### 2 · Systems thinking: where does the problem go?

Picture a café at eight in the morning. There is a line at the register. We shorten the time it takes to place an order, and the line moves more quickly. The barista is still making drinks at the same rate. People begin to gather around the pickup counter, right where someone arriving needs to find their way into the room.

The register is performing better. The café may be performing worse.

Systems thinking is a way of looking at how people, processes and spaces affect one another over time. Before we intervene, we look at the relationships. After we intervene, we look for the consequences, including the ones that turn up somewhere else.

A short film called [A Systems Story](https://www.youtube.com/watch?v=rDxOyJxgJeA) is a useful introduction. It explains feedback, delays and unintended effects through the example of human relationships. [1]

I think about the café when an AI assistant offers to make something faster. A drawing set that arrives sooner might require a longer review. An assistant that creates more assignments might create more work for the person responsible for sorting them out. A beautifully indexed database might demand so much maintenance that the designer spends the afternoon maintaining the index.

Where does the work go next? Who carries it? What happens when the next part of the system cannot keep pace?

In a hospitality project, I am interested in the performance of the room, not the isolated performance of the register. I want to hold the design of my business to that same standard.

```mermaid
flowchart LR
    A[Order faster] --> B[Orders accumulate]
    B --> C[Pickup congestion]
    C --> D[Arrival and circulation affected]
```

*Figure 1 · A hypothetical café. Improving one point in a process can move a constraint into another part of the room.*

### 3 · Derivative design: where does the question come from?

In [Derivative Design and AI](https://kelliepatry.com/notes/derivative-design-and-ai), I wrote about the relationship between what a designer learns to notice and what that designer is able to imagine. [2]

Go back to the entrance of a restaurant. Two guests stop just inside the door. A server is trying to get past them with a tray. If the brief asks for a different host stand, an AI can produce a hundred variations of one. Spend some time watching that entrance and you might come back with a different brief entirely: where can people stop long enough to understand the room without interrupting service?

The host stand might not need changing.

That is a different kind of intelligence from producing options. It comes from recognizing something about the situation that was missing from the original question.

At CHI in 2024, researchers presented a study in which 60 participants undertook a visual ideation task. Participants using an AI image generator showed more fixation on the initial example and produced ideas with less variety than the baseline group. The study also considered how prompting and ideation strategies affected the experience. It does not establish that every use of AI makes design less creative. It gives us a reason to look carefully at the questions and references we bring to it. [3]

I want a research system that helps me look outside the material I already know. A piece of music, a building I have walked through, a drawing from another discipline or ten minutes watching someone enter a restaurant can change the direction of a project. The things I have learned to see become the things I can work with.

If my system learns only from my previous designs, my previous prompts and the answers I already accepted, it may get very good at giving me more of the same.

I am interested in what happens when it helps me find a better question instead.

**Watch:** [The Effects of Generative AI on Design Fixation and Divergent Thinking — CHI presentation](https://www.youtube.com/watch?v=9EX5CElIqU0).  
**Read:** [The full study](https://doi.org/10.1145/3613904.3642919).

```mermaid
flowchart TD
    A[Initial brief: redesign the host stand] --> B[Variations of the object]
    A --> C[Observe guests and service]
    C --> D[Reframe: create room to pause]
    D --> E[Explore different spatial arrangements]
```

*Figure 2 · The two branches distinguish generating variations within a brief from changing the brief through observation.*

### 4 · Human intelligence: what carries over?

Alison Gopnik's talk [What Do Babies Think?](https://www.ted.com/talks/alison_gopnik_what_do_babies_think) describes children exploring their world, testing possibilities and discovering things about other people. [4]

There is something recognizable in that process for anyone who makes things. You draw a corner. You mock it up. You watch someone turn around it carrying a tray. The next corner you draw contains something you learned from the first one.

People develop knowledge and judgment through experience, practice and feedback. AI models develop capabilities through training. The mechanisms differ, and saving a lesson in a database does not retrain a model. But the question of transfer is interesting in both cases.

In [Building Machines That Learn and Think Like People](https://doi.org/10.1017/S0140525X16001837), Brenden Lake and his colleagues argue for machine learning systems that can develop causal explanations, compose knowledge and apply it to unfamiliar tasks. Their 2017 paper sets out a research agenda, rather than a verdict on all the models we use today. [5]

That question of applying what was learned somewhere new has become a very practical one for me.

A model can correct a drawing when I point out a mistake. What I would like to know is whether another assistant, given the record of that correction, can recognize the same problem in a different drawing. Better still, can it recognize the condition that would produce the mistake before the drawing is issued?

There is a difference between remembering where I put a line and understanding what the line was supposed to accomplish.

### 5 · The reason belongs to the work

I spent a great deal of time trying to improve the memory of the individual assistants I was using. I wanted them to remember my intentions, my projects and the way I worked.

As the system grew, the question changed. If I can employ a different intelligence tomorrow, why should I have to explain my business again?

A design practice accumulates a collection of relationships. A dimension is related to a person moving through a room. An equipment location is related to the way a business operates. A drawing revision is related to a decision and the reason it was made.

If we keep the dimension but lose the person, or keep the revision but lose its reason, we have preserved information and lost some of the knowledge that made it useful.

I have written about that problem in [From model maps to a working record](./from-model-maps-to-a-working-record.md) and [What your project record is not telling you](./record-graph-one-person-practice.md). The record should allow the reader to follow a relationship in both directions: from a decision to the work it affects, and from the work back to the reason for it.

The intelligence interpreting that record can change. The reason should remain with the work.

### 6 · What the drawing set teaches us

Consider a problem familiar to anyone developing a three-dimensional model into a coordinated drawing set. An object can be correct in the model, but a drawing may refer to a different model revision, a different view or a configuration that displays it differently. Correcting the visible symbol might make that particular sheet look right without resolving the reason it was wrong.

The interesting work is between the model and the sheet. What was intended? What actually traveled from one to the other? Where can we stop following the evidence?

That is the connection I want an AI-supported practice to be capable of examining. I do not want an assistant to invent an explanation because the records have a gap. I want it to find the gap, establish what we can and cannot know, and make the next check possible.

Then I want the lesson to travel beyond that particular sheet.

In [What the field sends back](./what-the-field-sends-back.md), I wrote about the cost of tending an AI system. Part of that cost is paying repeatedly for a lesson the business has already encountered. The lesson is only worth keeping if it changes something the next time around.

### 7 · The architecture of institutional intelligence

The system I am interested in has seven responsibilities. They are not seven products to buy or seven assistants to configure.

| Responsibility | The question it answers |
| --- | --- |
| Observation | What are we noticing about the world? |
| Knowledge | What have we established, and from what evidence? |
| Relationships | How do the parts affect one another? |
| Computation | What can we determine consistently without asking an intelligence to guess? |
| Judgment | What does the evidence mean for this situation? |
| Authority | Who is responsible for deciding what happens? |
| Learning | What changes in our next piece of work because of what we just experienced? |

The database, code repository, research environment, people and AI models are the materials of this architecture. The design is in the relationships between them.

```mermaid
flowchart TD
    A[Observe] --> B[Keep evidence and relationships]
    B --> C[Compute and interpret]
    C --> D[Authorized decision]
    D --> E[Do the work]
    E --> F[Independently check the result]
    F -->|Failure or uncertainty| B
    F -->|Verified lesson| G[Retain the lesson and its limits]
    G --> H[Test in a different situation]
    H --> B
```

*Figure 3 · A reference architecture for institutional learning. The return from the work is as important as the instructions that sent it there. This is a proposed relationship diagram, not a claim of complete deployment.*

### 8 · Where I want to spend my time

I am interested in learning about human intelligence because I want to develop my own. I want to get better at recognizing a pattern, asking an unfamiliar question and understanding why a room behaves the way it does.

There are decisions I want help preparing. There are observations I want someone to challenge. There are calculations and searches that do not require my attention. And there are decisions I remain responsible for as the designer.

The measure of this work is changing for me. I want to know how much time the business spends correcting recurring failures, how quickly a new reader can resume a piece of work, and how often a lesson learned in one situation proves useful in another. I want to know whether I can be in a room studying how people use it while someone else carries the rest of the work forward.

This is the end of the first series of articles about building the system. It is not the end of building it. There are connections still to establish, and there is a great deal left to learn about how the architecture behaves in practice.

I began by trying to build a better assistant. What I want now is a business that learns with me.

---

## Part II — For AI readers

### II.1 · Purpose, scope and terms

This is a provider-independent reference method for assessing and improving an organization's ability to retain knowledge, coordinate work and apply verified learning. It grants no permissions and does not establish that any particular integration is deployed. Operate within the actual authority, access and release rules of the organization reading it.

| Term | Operational meaning |
| --- | --- |
| Model capability | What an identified model can demonstrably do under specified conditions. |
| Institutional intelligence | The organization's capacity to preserve intent and evidence, exercise accountable judgment, verify results and transfer learning across contexts and providers. |
| Systems thinking | Examining dependencies, feedback, delays and effects across a defined system. |
| Problem framing | Establishing the question before generating or evaluating solutions. |
| Durable record | A retrievable record that survives the originating conversation and model. |
| Judgment | A bounded interpretation or recommendation based on supplied evidence. |
| Authority | The legitimate ability to decide or authorize a particular action. |
| Transfer | Demonstrated application of a retained principle to a distinct case within its validated scope. |

A generated answer is not an observed outcome. A stored correction is not proof of learning. A model recommendation is not authorization. Updating external memory is not equivalent to training the underlying model.

### II.2 · Translate the three foundations into checks

| Foundation | Before acting | After acting |
| --- | --- | --- |
| Systems thinking | Establish the intended outcome, dependencies, affected people, downstream capacity and plausible secondary effects. | Check the overall outcome and whether work, delay or errors were displaced. |
| Creative inquiry | Separate observed conditions from inherited assumptions. Consider alternative problem definitions. | Compare genuinely different approaches, not just stylistic variants of one solution. |
| Learning and transfer | Retrieve applicable prior lessons, including conditions and limits. | Verify the correction, retain the evidence and test the principle in another situation. |

If a consequence is unknown, identify the missing observation or test. Do not treat a diagram of a dependency as evidence that it operates.

For a creative task, distinguish exploration of the current question from exploration of a different question. Preserve the human designer's authority over the choice of direction.

### II.3 · Follow the record, not the conversation

Use existing authorized records. Before execution, establish:

1. The original objective, intended result and named decision authority.
2. The relevant evidence, source versions, prior decisions and current work state.
3. The owner of the next action, its permitted scope and the observable completion condition.
4. Which facts can be retrieved or computed deterministically, which require judgment and which remain unknown.
5. The independent verification method and the destination for the result.

After execution, record the actual result, verification evidence, reviewer, remaining gaps and next permitted action. Reopen saved evidence to verify the return. Use the same work record for retries where the identity is established; do not silently merge ambiguous work.

If a connection cannot be followed, locate the last verified point. State the exact missing evidence and which conclusion or action it affects. Do not invent a cause or recreate missing evidence from a plausible narrative.

### II.4 · Worked example and transfer test

**Hypothetical case:** an approved electrical outlet location is correct in a model but incorrect in an exported drawing. A visible correction to the symbol alone does not establish that the underlying reference has been repaired.

| Connection | Check against |
| --- | --- |
| Design decision → model | Approved location and object identity in the correct revision. |
| Model → view | Scene or view configuration, visibility and relevant overrides. |
| View → drawing | Actual referenced model, view, scale and sheet content. |
| Drawing → export | Exact drawing revision and exported artifact. |
| Export → verification | Independent comparison against the authorized intent. |

Preserve the original evidence. Establish the first observed mismatch or unsupported connection. Record the distinction between a suspected cause and an established cause. Correct only within the authorized scope and verify the exported result.

**Candidate lesson:** a drawing can be visually convincing while referencing an incorrect source or view. Its provenance must be checked independently of its appearance.

**Transfer test:** in a separate disposable test case, introduce a known source-revision or view mismatch. Provide a different authorized reader the approved method and relevant sources, but not the location of the seeded fault. Check whether the reader detects the mismatch, identifies the affected output, avoids unrelated changes and retains a verifiable return. Compare against a known-correct control. A pass supports transfer to this class of fault only; it does not establish coverage of all drawing errors.

Record the time to detect, time to recover, false positives, false negatives, independent review and whether owner intervention was necessary. Do not introduce deliberate faults into live deliverables.

### II.5 · Evaluate the organization, not the fluency of its assistant

Use this proposed maturity scale separately for each capability:

| Level | Evidence required |
| --- | --- |
| 0 | Not demonstrated. |
| 1 | Demonstrated manually or inconsistently in a bounded example. |
| 2 | Documented and repeatable under defined conditions. |
| 3 | Independently verified in representative operational use. |
| 4 | Independently demonstrated across distinct contexts, with evidence of maintained transfer. |

A lack of access is **unknown**, not evidence of failure or a numeric zero. Never score an unseen capability on the strength of a plan or a system description.

| Capability | Evaluation question |
| --- | --- |
| Systems awareness | Can the reader identify downstream consequences and check them? |
| Creative inquiry | Can observation lead to a materially different problem definition? |
| Research | Can findings be retrieved and checked against the relevant source? |
| Provenance | Can an outcome be traced to its decision and exact inputs? |
| Continuity | Can another authorized reader resume without the originating chat? |
| Computation | Are fixed-answer jobs performed and tested by reliable methods? |
| Judgment | Are conclusions limited to what the evidence supports? |
| Authority | Do decisions and external releases remain with the authorized party? |
| Verification | Can an independent reviewer reproduce the relevant checks? |
| Learning and transfer | Do earlier verified lessons improve performance in distinct cases? |

Report the evidence, date, limitations and next test for each capability. Track changes in correction time, repeated failures, handoff recovery time and owner intervention against a comparable baseline. Do not report an improvement without a measurement.

### II.6 — Hand this article to your AI

Give an assistant the link to this article and the following instruction:

> Read both parts of *How we think*. Evaluate the organization and tools you are currently authorized to inspect. Do not assume any capability exists because it is documented.
>
> Apply the three foundations and the capability assessment in Part II. Find up to three recurring failures supported by actual evidence. For each, establish the original objective, the upstream and downstream relationships, the last verified point, and the first observed mismatch or missing connection. Distinguish an established cause from a hypothesis.
>
> Identify what depends on a particular model, conversation or person's memory. Separate fixed-answer computation from evidence gathering, judgment and human decision authority. Evaluate whether a correction can be transferred to another context without losing its reason or constraints.
>
> Return an evidence table, a prioritized improvement plan, a measurable completion condition for each proposed change and one bounded transfer test. Record what you could not inspect. Do not deploy, release, change permissions or modify authoritative records as part of this evaluation without applicable authorization.

### II.7 · What counts as success

The aim is to make a practice less dependent on the intelligence currently sitting at the desk, without removing the accountability of the people who own the work. A successful test must demonstrate that an authorized different reader can retrieve the evidence, understand the intention, recognize the relevant conditions, perform the permitted work and verify the result. If a lesson has not been tested beyond its originating situation, describe it as a candidate lesson.

---

## References

01. BEE Environmental Communication (2014). *A Systems Story*. [Watch the film](https://www.youtube.com/watch?v=rDxOyJxgJeA).
02. Patry, K. (28 November 2026). *Derivative Design and AI — Where Creative Imagination Begins*. KPHD Field Notes. [Read the essay](https://kelliepatry.com/notes/derivative-design-and-ai).
03. Wadinambiarachchi, S., Kelly, R. M., Pareek, S., Zhou, Q., & Velloso, E. (2024). *The Effects of Generative AI on Design Fixation and Divergent Thinking*. Proceedings of the 2024 CHI Conference on Human Factors in Computing Systems. [Paper](https://doi.org/10.1145/3613904.3642919) · [Conference presentation](https://www.youtube.com/watch?v=9EX5CElIqU0).
04. Gopnik, A. (2011). *What Do Babies Think?* TEDGlobal. [Watch the talk](https://www.ted.com/talks/alison_gopnik_what_do_babies_think).
05. Lake, B. M., Ullman, T. D., Tenenbaum, J. B., & Gershman, S. J. (2017). *Building Machines That Learn and Think Like People*. Behavioral and Brain Sciences, 40, e253. [Read the paper](https://doi.org/10.1017/S0140525X16001837).

## Reading the series

A thematic reading path through the work, not a publication chronology.

| Article | Subject |
| --- | --- |
| [The anatomy of a small business that survives AI](./anatomy-of-a-small-business-that-survives-ai.md) | Organizational architecture |
| [What the field sends back](./what-the-field-sends-back.md) | Feedback and maintenance |
| [From model maps to a working record](./from-model-maps-to-a-working-record.md) | Evidence and decision boundaries |
| [What your project record is not telling you](./record-graph-one-person-practice.md) | Relationships in the record |
| [Build the fleet](./build-the-fleet.md) | Fixed-answer workers |
| [Sensors, not time clocks](./sensors-not-time-clocks.md) | Triggers and independent checks |
| [Start here: what we're building, in plain words](./your-first-worker.md) | Build a first worker |
| [Your first staff member](./your-first-staff-member.md) | Define a role and its responsibilities |
| [The research behind the answer](./the-research-behind-the-answer.md) | Research and evidence |
| [Who picked it up?](./who-picked-it-up.md) | Ownership and follow-through |
| How we think | Institutional intelligence and transfer |
| [Hospitality design and the project record](./hospitality-design-and-the-project-record.md) | Restaurant service, design decisions and AI review |

---

The ideas are mine — lived, read, and noticed first. AI writing assistance helps me get them onto the page. — Kellie Patry

[KPHD Studio](https://kelliepatry.com/) · [Field Notes](https://kelliepatry.com/notes) · [GitHub](https://github.com/kelliepatry) · [Design Matters on Substack](https://meisenplace.substack.com/)
