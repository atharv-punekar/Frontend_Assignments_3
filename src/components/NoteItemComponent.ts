import type { Note } from "../types";
import { Component } from "../core/Component";

interface NoteItemProps {
  note: Note;
}

export class NoteItemComponent extends Component<NoteItemProps> {
  render(): HTMLElement {
    const { note } = this.props;
    const preview = note.content.length > 100
      ? note.content.substring(0, 100) + "..."
      : note.content;

    const article = document.createElement('article');
    article.className = 'note-item';
    article.setAttribute('role', 'region');
    article.setAttribute('aria-label', `Note: ${note.title}`);
    article.setAttribute('data-link', '');
    article.setAttribute('href', `/note/${note.id}`);

    article.innerHTML = `
      <h3 class="note-title">${note.title}</h3>
      <time class="note-timestamp" datetime="${new Date(note.timestamp).toISOString()}">
        ${note.timestamp}
      </time>
      <p class="note-preview">${preview}</p>
    `;

    return article;
  }
}
