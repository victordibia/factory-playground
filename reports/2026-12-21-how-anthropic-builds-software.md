# How Anthropic builds software in 2026, with Katelyn Lesse

2026-12-21 · Source: [The Pragmatic Engineer, "How Anthropic builds software in 2026 with Katelyn Lesse"](https://newsletter.pragmaticengineer.com/p/how-anthropic-builds-software-in) (Gergely Orosz, published 25 November 2026)

## What it is

This is a podcast episode of about 1 hour 50 minutes with a written companion page. In it, Gergely Orosz interviews Katelyn Lesse, who leads platform engineering at Anthropic and owns the Claude API and the infrastructure behind Claude Code and Claude Desktop. These notes cover the companion page's summary and its twelve numbered takeaways. The full transcript was not in the text I could read.

## The ideas that matter

- **Rewrite in an unfamiliar language, verified by shadow traffic.** A few engineers, none of them Rust experts, used Claude to move the Messages API from a Python monolith to Rust in about five months. The old Python API worked as the test harness: the Rust version ran on shadow traffic until its responses matched. *(Intro; takeaways 1–3)*
- **Verification instead of line-by-line review.** There was no strict code review during the rewrite, and engineers reportedly read only about 20% of the generated code. The argument is that once outputs can be checked, people no longer need to read every line. *(Takeaway 3)*
- **Claude decides who reviews.** A classifier decides whether a PR needs a human, how many reviewers it needs based on risk, and which team should review it. Low-risk changes such as SDK bumps and flaky-test fixes can merge without a human. *(Takeaway 4)*
- **The bottleneck has moved to coordination.** Planning with the Inference, Research, Safety and App teams works the same way as before. Engineers now spend more time coordinating than implementing. Two-pizza teams of about 5–8 people still own systems and share on-call, and a Claude agent triages alerts before anyone is paged. *(Takeaways 5, 7, 8)*
- **Hiring and promotion are changing.** Coding interviews are being phased out because strong candidates who no longer write code by hand were failing them. Interviews that use coding agents are being tried instead. Promotions now weigh impact, such as CPU saved, latency cut and incidents avoided, more than how long a project took. *(Takeaways 11, 12)*

## What to read next

- [Migrating the Claude API to Rust](https://www.anthropic.com/research/migrating-api-to-rust): Anthropic's own write-up of the rewrite.
- [New problems for engineers to solve](https://www.katelynlesse.com/blog/new-problems-for-engineers-to-solve): Lesse's answer to the "identity crisis" engineers may feel. She points to the infrastructure problems around agents that are still unsolved.
- [What is happening with code reviews?](https://newsletter.pragmaticengineer.com/p/what-is-happening-with-code-reviews): a related Pragmatic Engineer deepdive on how review is changing.

## Sources

- Read: https://newsletter.pragmaticengineer.com/p/how-anthropic-builds-software-in (fetched through a summarizing tool). The page was not paywalled, but the episode transcript was not in the captured text. These notes therefore rest on the page's own summary and takeaways, not on the full conversation.
- Not read: the linked pages above and the episode video (https://youtu.be/9oNvKMd7xJo). They are only listed as pointers, and their content is not used here.
