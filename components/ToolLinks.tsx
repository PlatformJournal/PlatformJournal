export type ToolLink = { name: string; url: string; note: string };

export function ToolLinks({ tools }: { tools: ToolLink[] }) {
  return (
    <aside className="tool-links">
      <strong>Try it yourself — free tools from MeridianParagon</strong>
      <p>Hands-on tools related to this article. They run in your browser, no sign-up needed.</p>
      <ul>
        {tools.map((tool) => (
          <li key={tool.url}>
            <a href={tool.url} target="_blank" rel="noopener noreferrer">{tool.name} ↗</a>
            <span>{tool.note}</span>
          </li>
        ))}
      </ul>
      <p className="tool-links-more">Browse all 380+ free tools at <a href="https://meridianparagon.com" target="_blank" rel="noopener noreferrer">meridianparagon.com</a>.</p>
    </aside>
  );
}
