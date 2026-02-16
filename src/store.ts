import type { Note } from "./types";

class Store {
  private notes: Note[] = [];
  private listeners: Function[] = [];
  private readonly STORAGE_KEY = 'notes-app-data';

  constructor() {
    this.load();
  }

  private load() {
    const data = localStorage.getItem(this.STORAGE_KEY);
    if (data) {
      try {
        this.notes = JSON.parse(data);
      } catch (e) {
        console.error("Failed to load notes", e);
        this.notes = [];
      }
    }
  }

  private save() {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.notes));
    this.notify();
  }

  getNotes(): Note[] {
    return [...this.notes]; // Return copy to prevent mutation
  }

  getNoteById(id: number): Note | undefined {
    return this.notes.find(n => n.id === id);
  }

  addNote(note: Note) {
    this.notes.unshift(note); // Add to top
    this.save();
  }

  deleteNote(id: number) {
    this.notes = this.notes.filter(n => n.id !== id);
    this.save();
  }

  subscribe(listener: Function) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  private notify() {
    this.listeners.forEach(l => l());
  }
}

export const store = new Store();
