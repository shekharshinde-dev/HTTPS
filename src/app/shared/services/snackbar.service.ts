import { Injectable } from "@angular/core";
import { MatSnackBar, MatSnackBarConfig } from "@angular/material/snack-bar";


@Injectable({
    providedIn: "root"
})

export class SnackBarService {

    constructor(private _snackBar: MatSnackBar) { }

    openSnackBar(msg: string) {
        const matConfig: MatSnackBarConfig = {
            horizontalPosition: 'left',
            verticalPosition: 'top',
            duration: 3000
        }
        return this._snackBar.open(msg, 'close', matConfig)
    }
}