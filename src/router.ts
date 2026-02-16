import { NoteListComponent } from "./components/NoteListComponent.ts";
import { CreateNoteComponent } from "./components/CreateNoteComponent.ts";
import { NoteDetailComponent } from "./components/NoteDetailComponent.ts";

const routes = [
  { path: "/", component: NoteListComponent },
  { path: "/create", component: CreateNoteComponent },
  { path: "/note/:id", component: NoteDetailComponent },
];

export function navigateTo(url: string) {
  history.pushState(null, "", url);
  router();
}

export function router() {
  const path = window.location.pathname;
  const app = document.getElementById("app");

  if (!app) return;

  const route = routes.find((r) => {
    if (r.path.includes(":id")) {
      const base = r.path.split("/:")[0];
      return path.startsWith(base) && path.split("/").length === 3;
    }
    return r.path === path;
  });

  if (route) {
    let props = {};
    if (route.path.includes(":id")) {
      const id = path.split("/").pop();
      props = { id };
    }

    // Instantiate and mount component
    // We need to cast to any because TS doesn't know about our Component class structure here easily without complex types
    const component = new (route.component as any)(props);
    component.mount(app);
  } else {
    navigateTo("/");
  }
}

window.addEventListener("popstate", router);

document.addEventListener("click", (e) => {
  const target = (e.target as HTMLElement).closest("[data-link]");

  if (target) {
    e.preventDefault();
    navigateTo(target.getAttribute("href")!);
  }
});
