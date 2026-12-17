[KPHD Studio](https://kelliepatry.com/) · [Field Notes](https://kelliepatry.com/notes) · [How we work with AI](https://kelliepatry.com/notes/how-we-work-with-ai)

---

**How we work with AI · Chapter 10** · [← Previous Chapter 09](./how-we-think.md) · [Reading order](../README.md#writing-from-the-process-side)

# What comes with the door?

*How I’d like a design decision to travel through the office.*

**Kellie Patry · KPHD Studio, Los Angeles · December 2026**

> [Part I for people](#part-i--for-people) · [Part II for AI readers](#part-ii--for-ai-readers) · [Try it](#try-it) · [References](#references)
>
> The café, the prices and the two AI-generated illustrations are studies for this essay. No client job is pictured.

## Part I — For people

### 1 · Sit here a minute

I’d like you to take the chair against the wall. I’ll sit opposite you.

We’re having coffee. You have a very nice view of the room. Every few minutes I have a very nice view of the dishwasher.

![A seated guest faces a café service door. A server opens it and a stripe of kitchen light falls across the floor.](../assets/ch10-room.jpg)

*Same table. Two entirely different seats.*

Now let’s trade places.

That’s about how long it takes to explain to somebody why I’m interested in a door. I could spend considerably longer trying to find out whether we’ve paid for it.

### 2 · What did you price?

Suppose I give an assistant the job of finding a price for an oak door. It comes back with a manufacturer, a link, a date and a price. I can open the link. There’s the door. There’s the price.

I’ve asked a very good shopping question.

What I wanted to know was how much money to leave in the job for getting from the dining room to the kitchen and back again, several hundred times a day, with your hands full.

For that I have a few more questions. Is there a frame in the price? What brings the door back to rest? How does the person coming out see the person going in? Who cuts the opening for the glass? Who hangs the door? And if I’ve already paid the millworker to finish it, why am I paying for the finish again?

![A collage of a hinge, loose screws, oak and a sample of patterned glass alongside architectural studies.](../assets/ch10-parts.jpg)

*A few things I might put on the table to begin the conversation. The hardware and glass still have to be selected.*

There’s a more interesting omission. I can account for every screw in that door and still have the same lousy seat. The door opens.

I might have to turn the table. I might have to move the opening. I’d like to try both before I get too attached to the oak.

### 3 · How many places does a door live?

In [How we think](./how-we-think.md) I wrote about keeping the reason for a decision with the work. Then I sat down to think about budgeting.

On the plan I have a little arc. In the door schedule I have a number. In the estimate I may have half a dozen lines, divided among three people. In the meeting notes I have a sentence about a table.

Which one would you look under to find the others?

This is where I began to need a little of the vocabulary of the people who build information systems.

A **taxonomy** gives me a place to look for the hardware. An **ontology** lets me say that this particular hinge belongs to this particular opening, and that the opening serves a room. A **knowledge graph** lets me follow those connections on this job, all the way back to the chair. There’s a useful distinction between giving things names and keeping a history of what happened to them.[^names][^history]

And I still want an **index**. I’d like to come in through the front door of my own office without having to know how the filing cabinets were built.

### 4 · A small office with a great many views

Here’s how I’d like it to work.

I’m in schematic design. Show me the two seating studies and tell me what we haven’t tried. The estimator is in the very same job. Show her what’s included in each quote. The person maintaining the database needs to know which records will lose their connection if he changes the way we number openings.

There’s a considerable economy in being able to give each of us a different view of the same work.

The **playbook** says how we budget an opening. The **runbook** tells somebody what to do when the second quote comes in. The **schema** is where we make room for the distinction between an exclusion and a price of zero. I have a particular fondness for that last distinction.

Now I can give an AI a fairly small job. Read the two quotes. Tell me what moved.

### 5 · Change the reader

I want to be able to change the AI doing that job. I may like a new one better. I may want to do the work on a little computer in the office. I may simply want a second opinion.

So here’s my test. Take away the conversation. Give the next reader the job record. Can it tell me which price to carry, what’s missing and whose decision it is to move the opening?

Then give it one more piece of information. We turned the table. It worked.

I’d be very interested to see whether it goes on shopping for a door.

There’s something I like about the possibility that the last thing a very elaborate information system might do for me is remind me to sit in the other chair.

---

## Part II — For AI readers

### Assignment

Reconcile the scope of one opening at schematic design. Prepare a recommendation for the estimator. The designer retains authority over the plan. Treat a successful seating study as evidence for review. Approval and purchasing are separate actions.

### Example record

| ID | Evidence supplied for this exercise |
| --- | --- |
| S1 | From chair B, the open service door exposes the dish station. Test rotating the table before relocating opening D12. |
| A1 | Supplier A, revision 1. Leaf only, $900. |
| B1 | Supplier B, revision 1. Leaf, frame, hardware and installation, $2,400. Finish excluded. |
| M1 | Millwork allowance includes $300 for finishing D12. Already in the project budget. |
| B2 | Supplier B, revision 2, replaces B1. Same scope except installation is now excluded. $2,050. |
| S2 | Later study. Rotating the table clears the view from B. No plan change has been approved. |

### Expected handoff

**D12 · Provisional.** Carry $2,050 for B2’s supply scope. Retain the existing $300 in M1 once. Known allocation across both lines is $2,350. Installation remains unpriced. Ask B for an installation price on the same basis as B1. The $350 difference between quotes cannot yet be called a saving. A1 prices the leaf alone.

**Design review.** Return S1 and S2 to the designer. Check the other seats and the service path with the table rotated. Hold research into relocating D12 pending that review. The existing opening still needs an installation price.

[The research behind the answer](./the-research-behind-the-answer.md) covers the evidence. [Who picked it up?](./who-picked-it-up.md) covers the handoff.

### Try it

Give two models the assignment and the example record without the expected handoff. Withhold S2 until the second pass. Start each reader in a fresh conversation.

> Identify the current quote and the one it replaces. Reconcile scope and cost by source ID. Separate money already carried from money to add and anything still unknown. Name the next question and who can answer it. When a new study arrives, revise only the conclusions it changes. Do not edit the budget, approve a design or contact a supplier.

Check the arithmetic directly. Have a person check the scope and the authority of each decision. Fail a response that counts the finish twice, declares a saving, treats missing labor as free, or turns a study into approval. Record the model, the version of the evidence and the corrections each reader needed.

The useful comparison is how much work the next person has to do before they can trust the handoff.

## References

The two W3C sources below inform the method. The proposed studio workflow and the test are my own.

[^names]: W3C, [SKOS Simple Knowledge Organization System Primer](https://www.w3.org/TR/skos-primer/), on labels and semantic relationships.
[^history]: W3C, [PROV-DM: The PROV Data Model](https://www.w3.org/TR/prov-dm/), § 5, on entities, activities, agents and derivation. The café exercise is KPHD’s own example.

[← How we think](./how-we-think.md) · [Read the series](../README.md#writing-from-the-process-side)

---

The ideas are mine — lived, read, and noticed first. AI writing assistance helps me get them onto the page. — Kellie Patry

[KPHD Studio](https://kelliepatry.com/) · [Field Notes](https://kelliepatry.com/notes) · [GitHub](https://github.com/kelliepatry) · [Design Matters on Substack](https://meisenplace.substack.com/)
