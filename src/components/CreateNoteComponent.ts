import { store } from "../store";
import { navigateTo } from "../router";
import { Component } from "../core/Component";
import type { Note } from "../types";

export class CreateNoteComponent extends Component<{}, { title: string; content: string }> {
  constructor(props: {}) {
    super(props);
    this.state = { title: "", content: "" };
  }

  onMount() {
    const form = this.element?.querySelector("#note-form") as HTMLFormElement;
    const backLink = this.element?.querySelector(".back-link") as HTMLElement;
    const titleInput = this.element?.querySelector("#title") as HTMLInputElement;
    const contentInput = this.element?.querySelector("#content") as HTMLTextAreaElement;

    // Handle back link keyboard navigation
    if (backLink) {
      backLink.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          navigateTo("/");
        }
      });
    }

    if (titleInput) {
      titleInput.addEventListener("input", (e) => {
        this.state.title = (e.target as HTMLInputElement).value;
      });
    }

    if (contentInput) {
      contentInput.addEventListener("input", (e) => {
        this.state.content = (e.target as HTMLTextAreaElement).value;
      });
    }

    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        this.handleSubmit();
      });
    }
  }

  handleSubmit() {
    const { title, content } = this.state;

    // Basic validation
    if (!title.trim() || !content.trim()) {
      alert("Please fill in all fields");
      return;
    }

    const newNote: Note = {
      id: Date.now(),
      title: title.trim(),
      content: content.trim(),
      timestamp: new Date().toLocaleString()
    };

    store.addNote(newNote);
    navigateTo("/");
  }

  render(): HTMLElement {
    const container = document.createElement('div');
    container.innerHTML = `
      <a href="/" data-link class="back-link" role="button" tabindex="0">
        ← Back to Notes
      </a>
      <h1>✨ Create Note</h1>
      <form id="note-form">
        <div class="form-group">
          <label for="title">Note Title</label>
          <input 
            type="text" 
            id="title" 
            name="title"
            placeholder="Enter your note title..." 
            required 
            autocomplete="off"
            value="${this.state.title}"
          />
        </div>
        <div class="form-group">
          <label for="content">Content</label>
          <textarea 
            id="content" 
            name="content"
            placeholder="Write your note content here..." 
            required
          >${this.state.content}</textarea>
        </div>
        <button type="submit">
          <span>💾</span>
          <span>Save Note</span>
        </button>
      </form>
    `;
    return container;
  }
}
