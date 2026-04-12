import {Component} from '@angular/core';
import {FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators} from "@angular/forms";
import {IonicModule} from "@ionic/angular";
import {TitlePartComponent} from "../title-part/title-part.component";
import {NgClass} from "@angular/common";

@Component({
    selector: 'app-proof-form',
    templateUrl: './proof-form.component.html',
    styleUrls: ['./proof-form.component.scss'],
    imports: [
        FormsModule,
        IonicModule,
        ReactiveFormsModule,
        TitlePartComponent,
        NgClass
    ]
})
export class ProofFormComponent {
    proofForm: FormGroup = new FormGroup({
        proof: new FormControl(null, [Validators.required]),
    })

    previewUrl: string | null = null;

    onFileChange(files?: FileList | null) {
        if (!files?.length) return;

        const file = files[0];

        this.previewUrl = URL.createObjectURL(file);
        this.proofForm.patchValue({
            proof: file
        });
    }
}
