import data from './posts.json';

export default function Blog() {
  const posts = [...(data.posts || [])].sort((a, b) =>
    String(b.date).localeCompare(String(a.date))
  );

  return (
    <section>
      <h2>Blog</h2>
      {posts.map((post, i) => (
        <article key={i}>
          <h3>{post.title}</h3>
          <small>{post.date}</small>
          <p style={{ whiteSpace: 'pre-wrap' }}>{post.body}</p>
        </article>
      ))}
    </section>
  );
}
