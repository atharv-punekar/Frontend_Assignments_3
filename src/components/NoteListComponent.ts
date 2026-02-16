import { store } from "../store";
import { NoteItemComponent } from "./NoteItemComponent";
import { Component } from "../core/Component";


export class NoteListComponent extends Component {


  onMount() {
    store.subscribe(() => {
      this.update();
    });
  }

  onUpdate() {
    // Re-subscribe if needed, though usually not necessary unless component is remounted
  }

  // Cleanup subscription when component is destroyed (if we had a destroy method)
  // For now, since we just replace content, it's okay, but memory leaks could occur in a larger app.
  // In a real framework, we'd have componentWillUnmount.

  render(): HTMLElement {
    const notes = store.getNotes();
    const container = document.createElement('div');

    const header = `
      <div class="page-header">
        <h1>
          <span>📝</span>
          <span>My Notes</span>
        </h1>
        <a href="/create" data-link class="button">
          <span>✨</span>
          <span>Create Note</span>
        </a>
      </div>
    `;

    const notesContainer = document.createElement('div');

    if (notes.length === 0) {
      notesContainer.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-icon">📝</div>
          <h2 class="empty-state-title">No Notes Yet</h2>
          <p class="empty-state-description">Create your first note to get started</p>
        </div>
      `;
    } else {
      notesContainer.className = 'notes-container';
      notes.forEach(note => {
        const itemComponent = new NoteItemComponent({ note });
        notesContainer.appendChild(itemComponent.render());
      });
    }

    container.innerHTML = header;
    container.appendChild(notesContainer);

    return container;
  }
}
