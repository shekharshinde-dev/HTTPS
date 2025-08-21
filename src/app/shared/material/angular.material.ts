import { NgModule } from "@angular/core";
import {MatSnackBarModule} from '@angular/material/snack-bar';
import {MatCardModule} from '@angular/material/card';
import {MatDialogModule} from '@angular/material/dialog';
import {MatButtonModule} from '@angular/material/button';
import {MatInputModule} from '@angular/material/input';
import {MatSelectModule} from '@angular/material/select';
import {MatFormFieldModule} from '@angular/material/form-field';

const matArr = [MatSnackBarModule,MatCardModule,MatDialogModule,MatButtonModule,MatInputModule,MatSelectModule,MatFormFieldModule]

@NgModule({
    declarations : [],
    imports : [...matArr],
    exports : [...matArr]
})

export class MaterialModule{}