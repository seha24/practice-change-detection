import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  DestroyRef,
  inject,
  OnInit,
} from '@angular/core';

import { MessagesService } from '../messages.service';

@Component({
  selector: 'app-messages-list',
  standalone: true,
  templateUrl: './messages-list.component.html',
  styleUrl: './messages-list.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MessagesListComponent implements OnInit {
  private messagesService = inject(MessagesService);

  private cdRef = inject(ChangeDetectorRef); // cdRef: changeDetectionRef
  private destroyRef = inject(DestroyRef);

  // get messages() {
  //   return this.messagesService.allMessages;
  // }

  messages: string[] = [];

  ngOnInit() {
    const subscription = this.messagesService.messages$.subscribe(
      (messages) => {
        this.messages = messages;
        this.cdRef.markForCheck();
      },
    );

    this.destroyRef.onDestroy(() => {
      subscription.unsubscribe(); //clean up the subscription before the component is destroyed (removed)
    });
  }

  get debugOutput() {
    console.log('[MessagesList] "debugOutput" binding re-evaluated.');
    return 'MessagesList Component Debug Output';
  }
}
