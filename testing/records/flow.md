# Test record: Check sentence flow (WT9)

One AI answered the prompt as the writing coach and a second AI played the writer, using a made-up text. Nothing here is real work by a real person. Each message was saved as it was sent. This was the first and only run, and nothing has been corrected.

The writer's first message was the whole prompt that the website's "Copy prompt and text" button makes. Only the text they pasted into it is shown here.

## Metadata

| Field | Value |
|---|---|
| Date | 2026-12-22 |
| AI tool/model | Claude Opus 5.6 (claude-opus-5-6), run as a subagent in Claude Code, not in the claude.ai chat app |
| Prompt | WT9 from Writing Doctor 0.27.0 (TutorPrompts 4.5.0), chat version |
| Prompt SHA-256 | `b2ffc380dd33344ff7467513d8975520306363ba9379f1c1a2d155cdfeb9b655` |
| Check | flow |
| Document and audience | A paragraph in a quarterly report for managers |

## Transcript

### Turn 1 — Writer
````
Our response times got worse between April and June. Two members of the team left in April, and a third moved to another department in May. Training new staff takes about six weeks. The phone queue was open for an extra hour each day from 1 May. Customers told us in the spring survey that evenings suit them better. The average wait rose from four minutes to nine. An answer within five minutes is what our contract promises. Email enquiries were not affected. We recommend keeping the extra hour but starting it once the new staff are ready.
````

### Turn 1 — Coach
````
The connection is hardest to follow at sentence 4, where the paragraph moves from training to the phone queue. To see why, list the subject of each sentence and read the list on its own.

**What "subject" means here.** The **subject** of a sentence is the person or thing that *does the verb*, the verb being the doing or being word. In "**The boy** kicks the ball", the subject is "the boy", because the boy does the kicking. To find the subject, find the verb, then ask *who or what is doing it?*

**The subject is not the topic.** "Subject" is a technical grammar term. It does **not** mean what the sentence is *about*, or its main point. A sentence about climate can have "the committee" as its grammatical subject. We want the grammatical subject, not the topic.

**A note on passive sentences.** In "**The ball** is kicked by the boy", the subject is "the ball", even though the boy does the kicking. We still list "the ball", because we are tracking what the reader meets in the subject position. Your sentence 8 ("were not affected") is like this.

**Your subject string:**

> S1: *Our response times* → S2: *Two members of the team* (then *a third*) → S3: *Training new staff* → S4: *The phone queue* → S5: *Customers* → S6: *The average wait* → S7: *An answer within five minutes* → S8: *Email enquiries* → S9: *We*

**How it flows**

**S1 to S3 hold together.** The subject changes, but people leaving in S2 prepares the reader for "new staff" in S3. That is a clear follow-on, not a fault.

**S4 is where the thread drops.** S3 ends on "about six weeks" of training. S4 then opens on "The phone queue", which nothing before it has mentioned. Until then the reader has been following a staffing story, and nothing says how the longer opening hours relate to it. This matters because your recommendation in S9 depends on both.

**S5 and S6 have smaller gaps.** S5 mentions "evenings", but S4 only says "an extra hour", so the reader has to guess that the extra hour was in the evening. S6 then goes from what customers prefer to "The average wait". That picks up "response times" from S1, but four sentences later and with no signal that you are returning to it.

**S7 makes the reader wait.** "Five minutes" does connect with the "nine" in S6. But "our contract", which does the promising, comes near the end, so the reader learns late why five minutes matters.

**S8 is not a problem because it is passive.** It opens cold on a new subject, but a manager can probably see the contrast with phone calls.

**Over to you**

Start with the join between S3 and S4, and read it as a manager who doesn't know what happened that spring.

1. Do you already know how the extra hour connects to the staffing gap and simply haven't written it down, or have you not yet worked that out?
2. If you know the connection, what from S1 to S3 could S4 open on, so the reader is carried across?

If you haven't worked it out yet, the gap is a missing idea rather than a flow problem. WT3 Single Paragraph Analysis would be the better place to start.

Otherwise, try your own version of S4 and send it to me with S3. I'll run the same subject test on it. You can use this test on any paragraph: list the subjects, read down the list, and ask where a reader would lose the thread.
````

### Turn 2 — Writer
````
Yes, I know the link, I just didn't write it. We opened an extra hour in the evenings (6 to 7) from May because customers had asked for it, but it meant the same smaller team was covering more hours while the new people were still training. Here's S3 and S4:

Training new staff takes about six weeks. While they were training, the remaining team also had to cover an extra hour on the phone queue each evening from 1 May.
````

### Turn 2 — Coach
````
That fixes the break between S3 and S4. A manager can now see that fewer people were covering more hours, which the first version left them to work out.

**Your new string, S3 to S6:**

> S3: *Training new staff* → S4: *the remaining team* → S5: *Customers* → S6: *The average wait*

**Why S4 works now.** It opens on "While they were training", which picks up S3. Its subject, "the remaining team", also reaches back to the people who left in S2. The subject comes a few words into the sentence, but that's fine here because those words are the link.

Adding "each evening" also closes a gap in S5, where "evenings" used to come from nowhere.

**One small check.** S3 says how long training takes in general, but the paragraph never says that replacements had been hired. "While they were training" assumes the reader knows. Would your managers know that already? If not, a few words in S3 would cover it.

**The next join: S4 to S5 to S6.** S4 now ends with a stretched team, and S6 gives the result, the longer wait. S5, about the customer survey, sits between them, so the cause and its effect are separated.

You also told me that customers had asked for the extra hour, and that this was why you opened it. In the draft, S5 only reports what they said in the survey. The reader has to guess that it was the reason.

So, one question: **what job is S5 doing for your reader, and where in the paragraph would it do that job best?**

Try moving or rewording it, then send me everything from S3 to S6. Check that S6 follows from whatever now comes just before it.
````

### Turn 3 — Writer
````
S5 is there to explain why we added the hour, so it should go before we say we did it. They do know we'd replaced the three, but I've added it anyway. S3 to S6:

We replaced all three, but training new staff takes about six weeks. Customers had told us in the spring survey that evenings suit them better, so from 1 May we opened the phone queue for an extra hour each evening. This meant the remaining team were covering more hours while the new staff were still training. The average wait rose from four minutes to nine.
````

### Turn 3 — Coach
````
Yes, that works. The reason now comes before the decision, and the decision comes before its effect, so a manager can follow what happened in order.

**Your new string:**

> *We* → *Customers* → *This* → *The average wait*

**"We replaced all three"** picks up the three people from S2, so the staffing story carries straight on.

**"Customers"** is still a change of subject, but it no longer loses the reader. You are starting a second strand, and the same sentence shows why it matters. The next sentence then brings the two strands together. I'd leave it.

**"This"** can be vague at the start of a sentence, but here it clearly means opening for the extra hour.

**"The average wait"** now comes straight after the stretched team, so it reads as the result. You didn't need to change its wording, only what came before it.

Your recommendation is stronger too. By the time managers reach "once the new staff are ready", they know why the timing matters.

**One join left to look at: the wait and the contract.** The next sentence opens on "An answer within five minutes", and the reader only finds out at the end that this is what your contract promises. Managers have just read "nine", so ask yourself: **what do they need to know first, the five minutes or that there is a contractual promise?** Either can work. Opening on the number stays close to "nine", while opening on the contract shows sooner why nine is a problem. It's your choice, and I'm happy to look at it if you change it.

After that, the paragraph is in good shape for flow. To run this test on the rest of the report, list the subject of each sentence, read down the list, and stop wherever you can't see how you got from one to the next.

When you are ready to go back to your draft, type `summary` and copy the summary into Writing Doctor.
````

### Turn 4 — Writer
````
I think they need to know it's in the contract first, otherwise five minutes looks like a number I picked. Here's the end of it:

The average wait rose from four minutes to nine. Our contract promises an answer within five minutes. Email enquiries were not affected. We recommend keeping the extra hour but starting it once the new staff are ready.
````

### Turn 4 — Coach
````
Good reason, and the change does what you wanted. The five minutes now has a source before the reader meets it, and coming straight after "nine", it lets managers see for themselves that you missed the target.

**Your new string:**

> *The average wait* → *Our contract* → *Email enquiries* → *We*

"Our contract" is a new subject, but it follows easily because it gives the standard for the wait you've just reported.

**The email sentence is the only one that still stands apart.** It now sits between the missed target and your recommendation, so it interrupts the step from problem to action. Managers may well want the fact, because it shows the problem was limited to phones. If so, consider whether it would do that job better elsewhere, or with a signal that it is a contrast. If they don't need it, it's a candidate to cut.

**One thing in the recommendation is about meaning, not flow.** You say "keeping the extra hour but starting it" later, but the hour has been running since 1 May. A manager could read that as pausing it now and restarting it, or as something else. Since this is the sentence they will act on, make sure it says exactly what you want to happen now, and what happens once the new staff are ready.

Those are the last two things I'd look at. The main breaks are mended, and you did it by putting in the links you already knew. That's worth remembering for the rest of the report: when a subject jumps, first ask whether you know the connection and just haven't written it down.

When you are ready to go back to your draft, type `summary` and copy the summary into Writing Doctor.
````
