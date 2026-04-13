import {Component, inject} from '@angular/core';
import {FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators} from "@angular/forms";
import {IonicModule, LoadingController} from "@ionic/angular";
import {TitlePartComponent} from "../title-part/title-part.component";
import {NgClass} from "@angular/common";
import imageCompression from 'browser-image-compression';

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
    private loadCtrl = inject(LoadingController);

    proofForm: FormGroup = new FormGroup({
        proof: new FormControl(null, [Validators.required]),
    })

    previewUrl: string | null = null;

    async onFileChange(files?: FileList | null) {
        if (!files?.length) return;

        const loading = await this.loadCtrl.create({
            message: 'Compression...',
            spinner: 'lines-sharp-small'
        });
        await loading.present();

        const file = files[0];

        // Compression en JPEG de l'image (moins lourd en BDD)
        const options = {
            maxSizeMB: 1,
            maxWidthOrHeight: 1080,
            useWebWorker: true,
            fileType: 'image/jpeg'
        }

        const compressed = await imageCompression(file, options);

        this.previewUrl = URL.createObjectURL(compressed);
        this.proofForm.patchValue({
            proof: compressed
        });
        await loading.dismiss();
    }
}
