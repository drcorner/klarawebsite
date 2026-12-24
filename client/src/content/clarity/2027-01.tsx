import { Link } from "wouter";
import { CopyBlock, KlarasTake, Out } from "@/components/clarity/IssueParts";
import type { ClarityIssue } from "./types";

const issue: ClarityIssue = {
  slug: "january-2027",
  date: "2027-01-01",
  subject: "New church guidance on AI in sermons",
  preview:
    "Also this month, religious leaders and OpenAI employees signed a joint statement on AI personhood.",
  sections: [
    {
      heading: "Episcopal task force recommends disclosing AI use",
      body: (
        <>
          <p>
            An Episcopal Church task force recommends that churches tell people when AI has
            made a substantial contribution to their ministry. Its report singles out
            translation, teaching materials and official communications as areas where
            disclosure is especially appropriate.
          </p>
          <p>
            The task force urges clergy to rely mostly or entirely on human work for sermons,
            worship texts and pastoral care. The guidelines are advisory. In a survey the task
            force commissioned in early 2025, 73% of roughly 1,000 respondents expressed
            concern about AI use in sermon writing and other creative work.{" "}
            <Out href="https://episcopalnewsservice.org/2026/12/09/task-force-issues-guidelines-for-appropriate-use-of-ai-in-the-episcopal-church/">
              Episcopal News Service, Dec. 9
            </Out>
          </p>
        </>
      ),
    },
    {
      heading: "A Colorado pastor describes his sermon edit",
      body: (
        <>
          <p>
            Daniel Nealon, lead pastor of Deer Creek Church in Littleton, Colorado, asked
            ChatGPT to shorten a sermon. It cut 900 words from a 3,800-word draft in about
            eight seconds. Nealon says he usually spends an hour or two on that edit.
          </p>
          <p>
            In his essay, Nealon draws on Paul's discussion of spiritual gifts in 1 Corinthians
            12 to ask which kinds of work churches should reserve for their members.{" "}
            <Out href="https://byfaithonline.com/spiritual-gifts-the-local-church-and-ai/">
              Daniel Nealon in byFaith, Dec. 11
            </Out>
          </p>
          <KlarasTake>
            We'd like to know whether preachers learn something about the passage as they
            decide what to cut, and whether they still do when they review edits suggested by
            AI.
          </KlarasTake>
        </>
      ),
    },
    {
      heading: "Religious leaders and OpenAI employees oppose legal personhood for AI",
      body: (
        <p>
          Several U.S. Catholic bishops, other faith leaders and individual OpenAI employees
          signed an open letter opposing legal personhood for AI. The signers cite proposals in
          Delaware and Argentina to recognize companies run by AI agents. They argue that
          recognizing those companies could lead to granting legal personhood to AI systems
          themselves.{" "}
          <Out href="https://www.americamagazine.org/news/2026/12/08/us-bishops-protest-legal-personhood-ai/">
            OSV News in America, Dec. 8
          </Out>
        </p>
      ),
    },
    {
      tipLabel: "Clarity Tip for January",
      heading: "Tell ChatGPT about your faith",
      body: (
        <>
          <p>
            If you'd like ChatGPT to take your faith into account when you ask for advice, you
            can say so once in your{" "}
            <Out href="https://help.openai.com/en/articles/8096356-chatgpt-custom-instructions">
              custom instructions
            </Out>
            . On the web, go to{" "}
            <strong>Settings → Personalization → Custom instructions → ChatGPT</strong>.
          </p>
          <p>Here's a starting point you can copy and edit:</p>
          <CopyBlock text="I'm a Christian. When I ask for advice, help me think through what it would mean to love God and my neighbor. Point me to Bible passages that might challenge my thinking, too." />
          <p>
            If your church uses a catechism, you can name it and ask for a specific reference.
            Here's an example using the{" "}
            <Out href="https://www.opc.org/sc.html">Westminster Shorter Catechism</Out>:
          </p>
          <CopyBlock text="My church uses the Westminster Shorter Catechism. If it addresses my question, give me the question number so I can read it for myself." />
          <p>
            Keep it short. Longer instructions use more{" "}
            <Out href="https://help.openai.com/en/articles/4936856-what-are-tokens-and-how-to-count-them">
              tokens
            </Out>
            , so there's no need to paste in the whole catechism.
          </p>
        </>
      ),
    },
  ],
  postscript: (
    <>
      P.S. If you'd like to help keep Clarity free for readers, we'd welcome your support.{" "}
      <Link href="/donate">Donate</Link>
    </>
  ),
};

export default issue;
