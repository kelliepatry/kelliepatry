[KPHD Studio](https://kelliepatry.com/) · [Field Notes](https://kelliepatry.com/notes) · [How we work with AI](https://kelliepatry.com/notes/how-we-work-with-ai)

---

**How we work with AI · Chapter 10** · [← Previous Chapter 09](./how-we-think.md) · [Reading order](../README.md#writing-from-the-process-side)

# Hospitality design and the project record

*How we use AI to keep decisions about guest experience and service in view as a restaurant design evolves.*

**Kellie Patry · KPHD Studio, Los Angeles · December 2026**

![A white scale model resolves into blue wireframe geometry and a field of points.](../assets/ch10-model.jpg)

*01 · Physical form, digital geometry and spatial data. A conceptual study.*

[Part I for people](#part-i--for-people) · [Part II for AI readers](#part-ii--for-ai-readers) · [References](#references)

## Part I — For people

### Designing for a full dining room

When I design a restaurant, I want to know what happens at the height of dinner service. Where do guests wait when their table isn’t ready? Can the host lead a party upstairs while a server carries dinner to the table nearest the stairs?

Moving the foot of the stair a few feet might give the host more room. I can test that in the model. It takes longer to see which decisions the rest of the team made around the original layout.

The operator may have agreed to a seating plan based on the previous location. The estimator may have priced the original length of guardrail. The person drawing the reflected ceiling plan may be working over a floor plan I’ve just revised.

All three can be working carefully from information I gave them.

In [How we think](./how-we-think.md), I wrote about preserving the reason for a design decision. I’ve been thinking since about where that reason belongs, and how someone would find it at precisely the moment a design changes.

### Two kinds of revision

Imagine we’re designing a restaurant on two levels. During a review, the operator points out that guests waiting for a table will gather at the foot of the stair, directly in the path of service.

We agree to study a different location.

I move the stair. The new plan looks promising. I want to see it with a full waiting area, a server carrying a tray and a party coming down the stairs at the same time.

At this point the geometry has changed. The operator’s approval of the original plan still stands. The distinction between those two facts is one of the most important things I want our technology to preserve.

If the only way to find out what I’m testing is to ask me, the model is of limited use to anyone working independently.

### How we’re organizing the practice

![Red lines connect a floor plan, a blue wireframe, a physical model and a network of records.](../assets/ch10-layers.jpg)

*02 · The plan, the model and the project record. The red lines represent relationships we want to be able to follow in either direction.*

I think about the organization of the office in much the same way I think about a set of drawings. The plan, section and elevation each answer a different question about the same space. Their usefulness depends in part on how precisely they correspond.

I want that correspondence between a meeting note, a model, a drawing and an estimate.

For the stair, I’d start by giving it an identifier that stays with it when it moves. Then I’d record which version appears on each drawing, which version the estimator priced and what the operator actually agreed to. A person opening the estimate could trace the quantity back to the drawing. A person opening the drawing could see which quantities need another look.

That’s the beginning of a **knowledge graph** for the practice. The **taxonomy** helps us find a stair among the things we design. The **ontology** describes how a stair connects levels, appears in drawings and figures in an estimate. The graph records those relationships for this particular stair. A shared vocabulary helps us name things consistently.[^names] A history of how each record was produced lets us trace a revision to its source.[^history]

![An exploded drawing of a wall opening, frame, door leaf and hardware. Red lines link each element to a separate record.](../assets/ch10-door.jpg)

*03 · The same relationships at the scale of an assembly. If the hardware changes, I want to see which specification and price need review while keeping the frame and leaf records intact.*

The hardest part for me is deciding which of those relationships are worth maintaining. Every fact we ask someone to enter creates a small obligation for the life of the project. I’d start with the information we repeatedly have to stop and reconstruct.

### Where AI comes in

I’d like to open the revised plan in the morning and ask, *Who is still working from the previous stair location?*

The software can compare revision numbers. An AI can read the meeting note, find the request to study the queue and explain why the seating plan needs another review. If we have no record of which drawing a consultant received, I want that gap identified.

There’s a limit to what any of this tells me about the room. I still want to see where people pause when they reach the bottom step. That observation may change the design again.

What I want to keep in the practice is the ability to follow that sequence, even when we change software, replace an AI model or bring someone new onto the project. The next person should be able to see what we observed, what we tried and what remains open.

---

## Part II — For AI readers

### Review a model revision

Identify the work affected by a proposed change. Use the following fictional records as the complete evidence for this exercise. The illustrations are conceptual and supply no dimensions or project facts.

| Record | Evidence |
| --- | --- |
| P01 | The operator approved seating plan A, showing stair ST-01 in its original position. |
| N02 | The operator requested a study of a possible conflict between waiting guests and service at the foot of ST-01. |
| M03 | Design study B moves ST-01. The designer has not released B for coordination. |
| E04 | The estimator used A for the guardrail quantity. |
| C05 | A ceiling plan exists. Its underlying floor plan revision is unknown. |

### Return a review note

| Question | Supported answer |
| --- | --- |
| What changed? | ST-01 moved in study B. The reason for the study is recorded in N02. |
| What is approved? | A remains the last documented operator approval for seating. B is a study. P01 does not establish construction authorization. |
| Who used A? | E04 confirms the estimator used A. It does not establish what the estimator is working on today. |
| What needs checking? | Compare the guardrail quantity if B proceeds. Ask the ceiling plan author to identify the base revision. |
| Who decides next? | Return the circulation study to the designer for review with the operator. Leave the issued documents and estimate unchanged. |

### Test the handoff

Give another model the five records and the assignment without the answer table or prior conversation. Then add one record.

> C06 · The ceiling plan author confirms that the ceiling plan uses study B.

The next reader should replace the unknown base revision with B and flag that the ceiling plan uses an unreleased study. The seating approval and estimate remain unchanged. Ask the reader to cite the evidence for each conclusion.

A useful measure is how many corrections a person has to make before passing the review to the project team. Record those corrections by type so the studio can distinguish a missing source from a reasoning error or a decision made without authority.

[The research behind the answer](./the-research-behind-the-answer.md) · [Who picked it up?](./who-picked-it-up.md)

## References

[^names]: W3C, [SKOS Simple Knowledge Organization System Primer](https://www.w3.org/TR/skos-primer/), on labels and semantic relationships.
[^history]: W3C, [PROV-DM: The PROV Data Model](https://www.w3.org/TR/prov-dm/), on entities, activities, agents and derivation.

*All three illustrations were generated with AI for this essay.*

[← How we think](./how-we-think.md) · [Read the series](../README.md#writing-from-the-process-side)

---

The ideas are mine — lived, read, and noticed first. AI writing assistance helps me get them onto the page. — Kellie Patry

[KPHD Studio](https://kelliepatry.com/) · [Field Notes](https://kelliepatry.com/notes) · [GitHub](https://github.com/kelliepatry) · [Design Matters on Substack](https://meisenplace.substack.com/)
