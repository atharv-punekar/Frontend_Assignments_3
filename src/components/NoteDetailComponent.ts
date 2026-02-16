import { store } from "../store";
import { Component } from "../core/Component";
import { navigateTo } from "../router";


export class NoteDetailComponent extends Component<{ id: string }> {
    render(): HTMLElement {
        const noteId = parseInt(this.props.id);
        const note = store.getNoteById(noteId);

        const container = document.createElement('div');

        if (!note) {
            container.innerHTML = `
        <div class="empty-state">
           <a href="/" data-link class="back-link" role="button" tabindex="0">
            ← Back to Notes
          </a>
          <div class="empty-state-icon">😕</div>
          <h2 class="empty-state-title">Note Not Found</h2>
          <p class="empty-state-description">The note you are looking for doesn't exist.</p>
        </div>
      `;
            return container;
        }

        container.innerHTML = `
      <a href="/" data-link class="back-link" role="button" tabindex="0">
        ← Back to Notes
      </a>
      <article class="note-detail">
        <header class="note-header">
          <h1 class="note-title-large">${note.title}</h1>
          <time class="note-timestamp-large">${note.timestamp}</time>
        </header>
        <div class="note-content">
          ${note.content.replace(/\n/g, '<br>')}
        </div>
      </article>
    `;

        // Handle back link keyboard navigation
        const backLink = container.querySelector(".back-link") as HTMLElement;
        if (backLink) {
            backLink.addEventListener("keydown", (e) => {
                if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    navigateTo("/");
                }
            });
        }

        return container;
    }
}
