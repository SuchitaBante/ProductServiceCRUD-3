import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-get-confirm',
  templateUrl: './get-confirm.component.html',
  styleUrls: ['./get-confirm.component.scss']
})
export class GetConfirmComponent {
  msg!: string
  constructor(private _matRef: MatDialogRef<GetConfirmComponent>,
    @Inject(MAT_DIALOG_DATA) data: string
  ) {
    this.msg = data
  }
  onClose(falg: boolean) {
    this._matRef.close(falg)

  }
}
