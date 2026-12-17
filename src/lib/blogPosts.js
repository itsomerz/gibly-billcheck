// ============================================================================
// BLOG CONTENT — structured data module, same philosophy as rateTable.js:
// plain data in, rendered by src/app/blog/page.js and src/app/blog/[slug]/.
//
// CONTENT RULES (read before adding a post, human or agent):
//   - Educational and neutral ONLY. No retailer-favoring language, no "you
//     should pick X company," nothing that reads as financial advice. This
//     mirrors the stance already locked into TermsDisclaimer.jsx — BillZap is
//     an information service, not a marketer, and the blog has to hold that
//     line too or it undermines the regulatory positioning the whole app
//     depends on.
//   - Every post ends with a `cta` block pointing back to "/" (or "/rates")
//     — never to a specific retailer.
//   - `blocks` is a small set of plain content types, rendered by
//     src/app/blog/[slug]/page.js:
//       { type: "p", text }          — paragraph. **bold** supported inline.
//       { type: "h2", text }         — section heading.
//       { type: "ul", items: [...] } — bullet list. **bold** supported.
//       { type: "cta", text, href, label } — boxed call-to-action.
//   - `publishedAt` / `updatedAt`: "YYYY-MM-DD". Keep facts dated the same
//     way rateTable.js does — energy-market details age quickly.
// ============================================================================

export const BLOG_POSTS = [
  {
    slug: "carbon-tax-alberta-energy-bill",
    title: "Understanding Carbon Tax on Your Alberta Energy Bill",
    description:
      "Learn how carbon tax affects your energy bill in Alberta and what it means for your costs.",
    publishedAt: "2026-12-17",
    tags: ["carbon tax", "alberta energy", "energy bill"],
    blocks: [
      {
        type: "p",
        text:
          "In Alberta, you may notice a charge on your energy bill labeled as the **Carbon Tax**. This is a government-imposed tax aimed at reducing carbon emissions by making fossil fuels more expensive, thereby encouraging the use of cleaner energy sources.",
      },
      { type: "h2", text: "Why Does Carbon Tax Exist?" },
      {
        type: "p",
        text:
          "The purpose behind the carbon tax is to reduce greenhouse gas emissions, which contribute to climate change. By adding a cost to products that emit carbon dioxide when used, the government hopes to incentivize both individuals and businesses to lower their carbon footprints.",
      },
      { type: "h2", text: "How Is the Carbon Tax Calculated?" },
      {
        type: "ul",
        items: [
          "The carbon tax is applied based on the amount of fuel consumed. This means the more energy you use, the higher your carbon tax will be.",
          "Each type of fuel has a different emission factor, which affects how much carbon tax is charged for that fuel.",
          "For natural gas, which is commonly used for heating, the tax is calculated per gigajoule (GJ) consumed.",
        ],
      },
      { type: "h2", text: "Impact on Your Energy Bill" },
      {
        type: "p",
        text:
          "The carbon tax can significantly influence your total energy costs, especially during peak usage months such as winter. Understanding this cost can help you manage your energy use more effectively.",
      },
      {
        type: "cta",
        text: "Want to see how your current rate compares to others considering these charges?",
        href: "/rates",
        label: "Compare Your Rate on BillZap",
      },
    ],
  },
  {
    slug: "balancing-pool-charges-explained",
    title: "Decoding Balancing Pool Charges on Your Alberta Energy Bill",
    description:
      "Discover what Balancing Pool charges are and how they affect your Alberta energy bill.",
    publishedAt: "2026-12-11",
    tags: ["alberta", "energy bill", "balancing pool"],
    blocks: [
      { type: "h2", text: "What is the Balancing Pool?" },
      {
        type: "p",
        text:
          "In Alberta's deregulated electricity market, the **Balancing Pool** plays a unique role by managing specific contracts and overseeing electricity costs. This organization was created to help stabilize the market and manage certain financial responsibilities.",
      },
      { type: "h2", text: "Why Are Balancing Pool Charges on My Bill?" },
      {
        type: "p",
        text:
          "Customers might notice a charge on their electricity bill related to the **Balancing Pool**. This charge can vary depending on market conditions and is used to cover costs associated with unsold electricity from Power Purchase Arrangements (PPAs) and other financial operations.",
      },
      {
        type: "ul",
        items: [
          "Covers costs of unsold electricity from PPAs",
          "Supplemented by government when necessary",
          "Varies based on market conditions",
        ],
      },
      { type: "h2", text: "Impact of Balancing Pool Charges" },
      {
        type: "p",
        text:
          "Understanding the impact of these charges can help you better manage your energy bills. While they are typically a small portion of your bill, these charges can fluctuate with changes in the electricity market and government decisions.",
      },
      {
        type: "cta",
        text: "See how Balancing Pool charges affect your bill. Compare your rate with others in Alberta, and ensure you're making the most informed choices.",
        href: "/rates",
        label: "Compare Rates Now",
      },
    ],
  },
  {
    slug: "seasonal-changes-energy-bill",
    title: "How Seasonal Changes Impact Your Alberta Energy Bill",
    description:
      "Explore how seasonal variations affect your energy costs in Alberta and learn to manage your bills effectively.",
    publishedAt: "2026-12-04",
    tags: ["energy costs", "seasonal changes", "alberta"],
    blocks: [
      {
        type: "p",
        text:
          "Alberta's energy bills often fluctuate with the changing seasons. Factors like weather and daylight hours can significantly influence your overall costs. Understanding these variations can help you anticipate changes in your energy bill throughout the year. This post will explore how these seasonal changes impact your energy bill and what you can keep an eye on.",
      },
      { type: "h2", text: "Understanding Seasonal Energy Consumption" },
      {
        type: "p",
        text:
          "In Alberta, **winter months** tend to increase energy consumption due to heating needs. As temperatures drop, households and businesses rely more on electricity and gas for warmth. In contrast, **summer months** might see a spike in electricity usage due to air conditioning.",
      },
      {
        type: "ul",
        items: [
          "Higher heating costs in winter due to prolonged use of furnaces and heaters.",
          "Potential increase in summer bills from air conditioning and cooling appliances.",
          "Variations in daylight hours affecting lighting requirements.",
        ],
      },
      { type: "h2", text: "Managing Your Energy Costs Year-Round" },
      {
        type: "p",
        text:
          "While you can't control the weather, you can manage how these changes affect your energy bills. Consider energy-efficient appliances, smart thermostats, and regular maintenance of heating and cooling systems to moderate your energy consumption. Additionally, being aware of your usage patterns and adjusting habits accordingly can lead to significant savings.",
      },
      {
        type: "cta",
        text: null,
        href: "/rates",
        label: "Compare your energy rate on BillZap to find out how seasonal changes may impact your bill.",
      },
    ],
  },
  {
    slug: "energy-consumption-charges-alberta",
    title: "Understanding Energy Consumption Charges in Alberta",
    description:
      "A detailed guide to understanding energy consumption charges on your Alberta bill.",
    publishedAt: "2026-11-26",
    tags: ["energy bills", "consumption charges", "alberta"],
    blocks: [
      {
        type: "p",
        text:
          "Energy consumption charges are a significant part of your Alberta utility bill, and understanding them can help you make informed decisions about your energy use and costs. In this post, we'll break down these charges and clarify what you're really paying for.",
      },
      { type: "h2", text: "What Are Energy Consumption Charges?" },
      {
        type: "p",
        text:
          "Energy consumption charges represent the cost of the actual electricity or gas you use. These are calculated based on your **kilowatt-hour (kWh)** for electricity or **gigajoule (GJ)** for natural gas usage. This rate can vary depending on whether you are on a **fixed** or **variable** plan.",
      },
      { type: "h2", text: "How Are These Charges Calculated?" },
      {
        type: "ul",
        items: [
          "Your usage is tracked through your meter, which records your energy consumption over a billing period.",
          "You are billed for the amount of energy consumed at the rate specified in your plan.",
          "Different plans may include additional fees or tiered rates, where the first set amount of energy is charged at one rate, and excess consumption is charged at a higher rate.",
        ],
      },
      {
        type: "p",
        text:
          "It's vital to compare both the rates and the terms of a plan before making a decision. This is where tools like BillZap can help you understand how differences in rates can affect your total bill.",
      },
      {
        type: "cta",
        text: null,
        href: "/rates",
        label: "Compare your rate on BillZap to ensure you're on the right plan for your needs.",
      },
    ],
  },
  {
    slug: "understanding-administration-charges",
    title: "Understanding Administration Charges on Your Energy Bill",
    description:
      "Learn about administration charges on your Alberta energy bill and what they mean for your budget.",
    publishedAt: "2026-11-19",
    tags: ["energy bill", "Alberta", "administration charges"],
    blocks: [
      {
        type: "p",
        text:
          "Administration charges are a common part of your Alberta energy bill, but understanding them is crucial to managing your overall energy costs. These charges are typically included in both electricity and natural gas bills.",
      },
      { type: "h2", text: "What Are Administration Charges?" },
      {
        type: "p",
        text:
          "**Administration charges** cover the costs that energy retailers incur to maintain customer accounts, process billing, and provide customer service. They are typically a fixed charge that appears monthly on your bill, regardless of your actual energy consumption.",
      },
      { type: "h2", text: "How They Affect Your Bill" },
      {
        type: "ul",
        items: [
          "These charges are separate from the energy supply and distribution costs.",
          "They can vary by retailer, so it's essential to compare them when choosing a plan.",
          "The charges are usually fixed, making them predictable each month.",
        ],
      },
      {
        type: "p",
        text:
          "While the amount may seem minor compared to other charges, it's important to consider administration charges when budgeting for your energy costs. Over a year, even small monthly charges can add up.",
      },
      {
        type: "cta",
        text: null,
        href: "/rates",
        label: "Compare your energy rate on BillZap now to make sure you're on the best plan for your needs.",
      },
    ],
  },
  {
    slug: "decoding-delivery-charges-alberta-bill",
    title: "Decoding Delivery Charges on Your Alberta Energy Bill",
    description:
      "Learn about the delivery charges on your Alberta energy bill and how they impact your costs.",
    publishedAt: "2026-11-12",
    tags: ["energy bill", "delivery charges", "alberta"],
    blocks: [
      {
        type: "p",
        text:
          "Bills can be confusing, and one of the often misunderstood parts is the **delivery charges**. These costs can significantly impact what you pay each month, regardless of your energy usage.",
      },
      { type: "h2", text: "What Are Delivery Charges?" },
      {
        type: "p",
        text:
          "Delivery charges cover the cost of getting electricity and natural gas from the provider to your home. This involves maintenance of the delivery network, infrastructure, and ensuring reliable service.",
      },
      { type: "h2", text: "Components of Delivery Charges" },
      {
        type: "ul",
        items: [
          "**Transmission Charges**: Costs of moving energy between regions.",
          "**Distribution Charges**: Local delivery fees to your specific area.",
          "**Balancing Pool Charges**: Adjustments related to the balancing pool account.",
        ],
      },
      {
        type: "p",
        text:
          "Understanding these charges can help you better manage your energy budget. While you can't choose to avoid these costs, being aware of how they're structured may assist in making informed decisions.",
      },
      {
        type: "cta",
        text: null,
        href: "/rates",
        label: "Compare your current rate on BillZap to ensure you're not overpaying.",
      },
    ],
  },
  {
    slug: "transmission-distribution-charges-alberta",
    title: "Understanding Transmission and Distribution Charges on Your Alberta Energy Bill",
    description:
      "Learn about the transmission and distribution charges on your Alberta energy bill and how they impact your costs.",
    publishedAt: "2026-11-10",
    tags: ["energy bills", "alberta", "charges"],
    blocks: [
      {
        type: "p",
        text:
          "If you’ve ever examined your Alberta energy bill closely, you may have noticed charges labeled as **transmission** and **distribution** fees. Understanding these can help demystify the overall cost of your energy consumption.",
      },
      { type: "h2", text: "What Are Transmission and Distribution Charges?" },
      {
        type: "p",
        text:
          "Transmission charges cover the cost of moving electricity from generation sites to local substations. **Distribution charges**, on the other hand, are the costs associated with delivering that electricity from substations to your home or business.",
      },
      {
        type: "ul",
        items: [
          "Transmission is like the highway for electricity, moving it across long distances.",
          "Distribution is like the local roads, transporting electricity the final leg to your door.",
          "Both fees are typically included in your monthly bill, regardless of your energy provider.",
        ],
      },
      { type: "h2", text: "How Do These Charges Affect Your Bill?" },
      {
        type: "p",
        text:
          "These charges might seem small but can contribute significantly to the total on your energy bill. They are regulated fees and tend to remain consistent, offering little room for consumers to alter them through provider choice.",
      },
      {
        type: "ul",
        items: [
          "Transmission and distribution charges are not influenced by your energy usage.",
          "The Alberta Utilities Commission (AUC) regulates these rates to ensure fairness.",
          "Consider these fees as non-negotiable parts of your energy costs.",
        ],
      },
      {
        type: "cta",
        text: null,
        href: "/rates",
        label: "Compare your energy rates on BillZap today.",
      },
    ],
  },
  {
    slug: "rate-of-last-resort-alberta-explained",
    title: "What Is the Rate of Last Resort (RoLR) in Alberta — And Should You Be On It?",
    description:
      "Alberta's default electricity rate explained: what the RoLR actually is, how it's set, and how to tell if a competitive fixed-rate plan would cost you less.",
    publishedAt: "2026-10-26",
    tags: ["basics", "electricity", "alberta"],
    blocks: [
      {
        type: "p",
        text:
          "If you've never actively chosen an electricity plan in Alberta, you're very likely on the **Rate of Last Resort (RoLR)** — sometimes also called the Regulated Rate Option (RRO). It's the default rate every Alberta electricity consumer is automatically billed at unless they sign a contract with a competitive retailer. It isn't a bad rate, and it isn't a trap — but it's worth understanding what it is before deciding whether to stay on it.",
      },
      { type: "h2", text: "Where the RoLR comes from" },
      {
        type: "p",
        text:
          "Alberta deregulated its electricity market years ago, which means you get to choose your retailer — but nobody is forced to choose. If you never pick a competitive plan (or if a fixed-term contract ends and you don't renew), you default to the RoLR, set by a Regulated Rate Provider in your service territory (ENMAX in Calgary, EPCOR in Edmonton, and others elsewhere) under rules set by the **Alberta Utilities Commission (AUC)**.",
      },
      { type: "h2", text: "The thing people don't expect: it moves" },
      {
        type: "p",
        text:
          "Unlike a fixed-rate competitive contract, the RoLR is **not locked in**. It's tied to wholesale market pricing and is set on a regular cycle, so it can rise and fall from one period to the next — sometimes by a lot, especially in winter months when Alberta's power market gets volatile. If your bill has felt unpredictable, this is usually why.",
      },
      { type: "h2", text: "RoLR vs. a competitive fixed-rate plan" },
      {
        type: "ul",
        items: [
          "**RoLR**: no contract, no cancellation fee, rate can change with the market — simple, but exposed to price swings.",
          "**Competitive fixed plan**: you lock a rate for a term (often 1–5 years), trading flexibility for predictability — worth it if the locked rate is meaningfully below what the RoLR is likely to average over that term.",
          "**Competitive variable plan**: still floats with the market like the RoLR, but from a different retailer and fee structure — only worth it if the math (including any transaction fees) actually beats the RoLR.",
        ],
      },
      {
        type: "p",
        text:
          "There's no universally \"right\" answer — it depends on your appetite for predictability and what rates are actually available in your territory right now, not on general advice. The only way to know if switching makes sense for you is to compare your *current* rate against *current* competitive offers.",
      },
      {
        type: "cta",
        text: "See exactly how your current rate stacks up against every major Alberta retailer, ranked purely by price.",
        href: "/",
        label: "Compare your rate free →",
      },
    ],
  },
  {
    slug: "fixed-vs-variable-electricity-alberta",
    title: "Fixed vs. Variable Electricity Rates in Alberta: How to Actually Decide",
    description:
      "A plain-language breakdown of fixed vs. variable electricity plans in Alberta — what each one trades off, and the questions worth asking before you lock into either.",
    publishedAt: "2026-10-26",
    tags: ["basics", "electricity", "alberta"],
    blocks: [
      {
        type: "p",
        text:
          "Almost every Alberta electricity plan — whether it's the default RoLR or a competitive retailer's offer — falls into one of two buckets: **fixed** or **variable**. The names are self-explanatory, but the real-world trade-off is worth spelling out.",
      },
      { type: "h2", text: "Fixed-rate plans" },
      {
        type: "p",
        text:
          "A fixed plan locks your per-kWh rate for a set term, commonly 1 to 5 years in Alberta. Your rate doesn't move even if wholesale power prices spike. The trade-off: you're committing to a term, and most fixed plans carry some form of early-termination condition if you leave before it's up — always worth reading before you sign, not after.",
      },
      { type: "h2", text: "Variable-rate plans" },
      {
        type: "p",
        text:
          "A variable plan (including Alberta's RoLR) moves with the wholesale market, usually recalculated monthly. Some months it'll beat a comparable fixed rate; other months — especially cold snaps when Alberta demand spikes — it can swing well above it. No long-term commitment, but no predictability either.",
      },
      { type: "h2", text: "Questions worth asking before you choose" },
      {
        type: "ul",
        items: [
          "**How much does an unpredictable bill actually bother you?** If a $40 swing in a winter month would stress your budget, that alone is a reason to lean fixed.",
          "**What's the fixed rate actually being offered right now, compared to your current rate?** A fixed plan only pays off if the locked-in number beats what you'd likely average on variable over the same term — not just \"fixed sounds safer.\"",
          "**What happens if you need to leave early?** Check the cancellation terms, not just the headline rate.",
          "**Is a \"transaction fee\" or admin fee layered on top?** Some variable plans add a per-kWh or per-GJ fee on top of the market price — that changes the real comparison.",
        ],
      },
      {
        type: "cta",
        text: "BillZap shows both fixed and variable offers side by side, ranked by price, so you can see the actual trade-off instead of guessing.",
        href: "/",
        label: "Compare fixed & variable rates →",
      },
    ],
  },
  {
    slug: "how-to-read-alberta-energy-bill",
    title: "How to Read Your Alberta Energy Bill (and Spot If You're Overpaying)",
    description:
      "A walkthrough of what's actually on an Alberta electricity or gas bill — which number is your real rate, which charges are fixed no matter who you buy from, and how to check yourself against current market offers.",
    publishedAt: "2026-10-26",
    tags: ["basics", "bills", "alberta"],
    blocks: [
      {
        type: "p",
        text:
          "An Alberta energy bill packs a lot onto one page, and the number that actually matters for comparison shopping — your per-kWh or per-GJ **energy rate** — is easy to lose next to delivery charges, riders, and taxes. Here's how to find it.",
      },
      { type: "h2", text: "What's on the bill, roughly" },
      {
        type: "ul",
        items: [
          "**Energy/commodity charge** — the actual price per kWh (electricity) or per GJ (gas) you're paying for the energy itself. This is the number that changes based on who you buy from and which plan you're on — the one worth comparing.",
          "**Distribution / transmission charges** — the cost of the wires and pipes delivering the energy to your home. These are regulated and essentially the same no matter which retailer you choose, so they're not part of a useful rate comparison.",
          "**Riders and local access fees** — smaller regulated charges that vary by utility territory, also not retailer-dependent.",
          "**Admin or transaction fees** — these ARE retailer-dependent, and some variable plans add one on top of the market rate. Worth checking for.",
          "**GST** — applied to the total.",
        ],
      },
      { type: "h2", text: "The number to actually compare" },
      {
        type: "p",
        text:
          "When you're checking whether you're overpaying, the energy/commodity rate is what to compare against current offers — not your total bill, since total bill size is driven mostly by how much energy you used, not by the rate you're paying. Two households with identical rates can have very different total bills just from usage.",
      },
      { type: "h2", text: "The fastest way to check" },
      {
        type: "p",
        text:
          "Rather than manually tracking down current competitive rates across every Alberta retailer, you can upload a photo of your bill and get it read automatically and compared against current market offers in seconds.",
      },
      {
        type: "cta",
        text: "Upload your bill and see exactly how your rate compares — free, no sign-up required to see your result.",
        href: "/",
        label: "Check your bill free →",
      },
    ],
  },
];

export function getAllPosts() {
  return [...BLOG_POSTS].sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1));
}

export function getPostBySlug(slug) {
  return BLOG_POSTS.find((p) => p.slug === slug) ?? null;
}

export function getAllSlugs() {
  return BLOG_POSTS.map((p) => p.slug);
}
