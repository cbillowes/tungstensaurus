---
sidebar_position: 4
description: Write down what you want to run, and let a tool build it. Let Dave fix something by hand, and see who notices.
cover: /img/practices/iac.webp
---

import Demo from '@site/src/components/Patterns/Demo';
import Scenarios from '@site/src/components/Scenarios';
import { planAndApply } from '@site/src/components/Concepts/practices';

# Infrastructure as code

Describe your servers, databases and networks in files, and let a tool make them real.

![A proud baker holding a tray with three identical gingerbread houses with glowing windows](/img/practices/iac.webp)

## The idea

You can build a house by clicking around in a cloud console. It'll be lovely. Then somebody asks for a second one, exactly the same, and you try to remember what you clicked in March.

With a recipe, the second house is as easy as the first. The files live in Git, so you also know **who changed what, when and why**.

Most tools work in two steps. **Plan** compares your files with what's running, and shows the difference. **Apply** makes the difference go away:

<Demo {...planAndApply} />

You describe the result and not the steps, so it's [declarative](../paradigms/declarative.md). Applying twice does the same as applying once, so it's [idempotent](../concepts/key-concepts/idempotency.md) as well. That's two good words for your next meeting.

## Example

In Terraform or OpenTofu, it looks like this:

```hcl
resource "aws_instance" "shop" {
  count         = 3
  ami           = var.shop_image
  instance_type = "t4g.small"
}

resource "aws_s3_bucket" "invoices" {
  bucket = "ticket-shop-invoices"

  lifecycle {
    prevent_destroy = true  # refuse any plan that would delete it
  }
}
```

Need a test environment? Use the same files with smaller numbers.

## Which tool?

| Tool | What it's like | Good when |
| --- | --- | --- |
| **Terraform**, **OpenTofu** | Its own small language, and it works with nearly every provider. OpenTofu is the open source fork | You want what most job adverts ask for |
| **Pulumi**, **AWS CDK** | The same idea in TypeScript, Python and others | Your team would rather write code than configuration |
| **CloudFormation**, **Bicep** | Made by AWS and Azure for their own clouds | You live in one cloud and plan to stay |
| **Ansible** | Sets up what's *inside* a machine | You have servers to look after, not only to create |
| **Kubernetes manifests** | Describe what runs in a cluster, which keeps comparing by itself | You already have a cluster |

Learn one properly. The second takes a weekend, because the ideas are the same.

## Good habits

1. **Review the plan, not only the code.** Three changed lines can delete a database.
2. **Let the pipeline apply it.** Then it isn't done from a laptop, on a train, on the wrong branch.
3. **Share the state, and lock it.** Terraform remembers what it made in a *state* file. Keep it in shared, encrypted storage, where two people can't change it at once.
4. **Keep secrets out of the files.** They can end up in the state too, so be strict about who can read it.
5. **Split it up.** If the network, the database and the website live apart, a mistake in one can't take the others with it.

## Watch out for

- **Drift.** Someone changes a thing by hand, and now the file is fiction. Run a plan every night, and have it tell you when there's a difference.
- **"Must be replaced".** The three most expensive words in a plan. Look for them every time.
- **Clever modules.** If it takes forty settings to create a bucket, you've written a worse version of the cloud.
- **Thinking that it's a backup.** Code can rebuild the database. It can't rebuild what was in it.

## What would you do?

<Scenarios
  done="Read the plan, change the file, and be kind to Dave."
  items={[
    {
      question: 'The site is down at 2am. You can fix it in the console in one minute, or through the pipeline in twenty.',
      options: [
        { answer: 'Use the pipeline. Rules are rules.', reply: 'Nineteen extra minutes of downtime is a high price for tidiness.' },
        { answer: 'Fix it in the console, then put the same change in the file.', senior: true, reply: 'People first, then paperwork. Do the second part before you go to bed, or the next apply will bring the problem back. Then ask why the pipeline takes twenty minutes.' },
        { answer: 'Fix it in the console and go back to sleep.', reply: 'Sweet dreams. The next person to apply the file will undo your fix, and won’t know why the site is down.' },
      ],
    },
    {
      question: 'Your company has three years of infrastructure that was made by clicking. Where do you start?',
      options: [
        { answer: 'Rebuild all of it from code.', reply: 'That’s a year of work, and nobody will see a difference if it goes well.' },
        { answer: 'Put new things in code, and import the old ones as you touch them.', senior: true, reply: 'Most tools can import what’s already there. Start with something small that changes often. The server that nobody has touched since 2023 can wait.' },
        { answer: 'Leave it. It works.', reply: 'It does, until it has to be built again in a hurry, by someone who wasn’t there.' },
      ],
    },
    {
      question: 'An AI agent wrote your change. The plan says: 4 to add, 1 to change, 1 to destroy.',
      options: [
        { answer: 'Apply it. It’s mostly adding.', reply: 'It’s always the one at the end.' },
        { answer: 'Find out what gets destroyed, and why.', senior: true, reply: 'It may be harmless, such as an old rule. It may be the customers. You can’t tell from the number, so open the plan.' },
        { answer: 'Ask the agent whether it’s safe.', reply: 'Its explanation can help you look in the right place. But it also thought that the change was a good idea.' },
      ],
    },
  ]}
/>

## With AI

AI is good at this. The files are plain text, there are millions of examples, and the plan shows you what would happen before it does. Ask it to write a first version, or to explain a plan that's 300 lines long.

- **Let it plan, and don't let it apply.** Give an agent credentials that can only read. A person approves the rest.
- **Check the bill.** It'll happily pick a database that costs more than you do.
- **Check who can get in.** "Allow everything from everywhere" makes the error go away, so it turns up a lot. Scanners such as [Trivy](https://trivy.dev) and [Checkov](https://www.checkov.io) catch the obvious ones.
- **Check that it exists.** Settings get renamed between versions, and models remember the old ones. `terraform validate` doesn't mind telling you.

## Try it

Pick one small thing that somebody made by hand, such as a storage bucket or a DNS record. Import it into code and run a plan until it says that there's nothing to change. Then ask who else knew it was there.

If you don't have a cloud account, the [OpenTofu documentation](https://opentofu.org/docs/) is a good place to begin, and it can manage Docker containers on your own laptop for nothing.
