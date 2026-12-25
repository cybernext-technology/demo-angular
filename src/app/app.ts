import { Component, TransferState, inject, makeStateKey } from '@angular/core';

const RENDERED = makeStateKey<string>('rendered');

/** The time comes from the server and is handed to the browser, so it shows the page was rendered there. */
@Component({
  selector: 'app-root',
  templateUrl: './app.html',
})
export class App {
  private readonly state = inject(TransferState);
  protected readonly rendered = this.state.get(RENDERED, '') || this.now();

  private now(): string {
    const time = new Date().toLocaleString('th-TH', { timeZone: 'Asia/Bangkok', dateStyle: 'long', timeStyle: 'medium' });
    this.state.set(RENDERED, time);
    return time;
  }
}
