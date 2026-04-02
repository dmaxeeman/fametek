type Platform = "Facebook" | "Instagram";

type PostStatus = "Draft" | "Scheduled" | "Published";

interface SocialPost {
  id: number;
  title: string;
  platform: Platform;
  status: PostStatus;
  scheduledAt: string;
}

const posts: SocialPost[] = [
  {
    id: 1,
    title: "Spring Product Teaser",
    platform: "Facebook",
    status: "Scheduled",
    scheduledAt: "2026-04-03 09:00"
  },
  {
    id: 2,
    title: "Behind the Scenes Reel",
    platform: "Instagram",
    status: "Draft",
    scheduledAt: "2026-04-04 12:30"
  },
  {
    id: 3,
    title: "Customer Story Highlight",
    platform: "Facebook",
    status: "Published",
    scheduledAt: "2026-04-01 16:00"
  }
];

const app = document.querySelector<HTMLDivElement>("#app");

if (!app) {
  throw new Error("App container not found");
}

app.innerHTML = `
  <main class="container">
    <header class="header">
      <h1>Social Media Post Tracker</h1>
      <p>Track Facebook and Instagram posts in one place.</p>
    </header>

    <section class="stats" aria-label="Post summary">
      <article>
        <h2>Total Posts</h2>
        <p id="totalPosts"></p>
      </article>
      <article>
        <h2>Scheduled</h2>
        <p id="scheduledPosts"></p>
      </article>
      <article>
        <h2>Published</h2>
        <p id="publishedPosts"></p>
      </article>
    </section>

    <section class="table-section" aria-label="Tracked posts">
      <table>
        <thead>
          <tr>
            <th>Title</th>
            <th>Platform</th>
            <th>Status</th>
            <th>Scheduled Time</th>
          </tr>
        </thead>
        <tbody id="postRows"></tbody>
      </table>
    </section>
  </main>
`;

const totalPosts = document.querySelector<HTMLParagraphElement>("#totalPosts");
const scheduledPosts = document.querySelector<HTMLParagraphElement>("#scheduledPosts");
const publishedPosts = document.querySelector<HTMLParagraphElement>("#publishedPosts");
const postRows = document.querySelector<HTMLTableSectionElement>("#postRows");

if (!totalPosts || !scheduledPosts || !publishedPosts || !postRows) {
  throw new Error("Missing required UI elements");
}

totalPosts.textContent = String(posts.length);
scheduledPosts.textContent = String(
  posts.filter((post) => post.status === "Scheduled").length
);
publishedPosts.textContent = String(
  posts.filter((post) => post.status === "Published").length
);

postRows.innerHTML = posts
  .map(
    (post) => `
      <tr>
        <td>${post.title}</td>
        <td>${post.platform}</td>
        <td><span class="status status-${post.status.toLowerCase()}">${post.status}</span></td>
        <td>${post.scheduledAt}</td>
      </tr>
    `
  )
  .join("");
