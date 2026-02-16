export abstract class Component<P = {}, S = {}> {
  protected props: P;
  protected state: S;
  protected element: HTMLElement | null = null;

  constructor(props: P) {
    this.props = props;
    this.state = {} as S;
  }

  setState(partialState: Partial<S>) {
    this.state = { ...this.state, ...partialState };
    this.update();
  }

  setProps(props: P) {
    this.props = props;
    this.update();
  }

  mount(container: HTMLElement) {
    this.element = this.render();
    container.innerHTML = '';
    container.appendChild(this.element);
    this.onMount();
  }

  update() {
    if (!this.element || !this.element.parentElement) return;
    
    const newElement = this.render();
    this.element.replaceWith(newElement);
    this.element = newElement;
    this.onUpdate();
  }

  onMount() {}
  onUpdate() {}

  abstract render(): HTMLElement;
}
