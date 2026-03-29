import {Component, input} from '@angular/core';
import {NgClass} from "@angular/common";

@Component({
    selector: 'app-tooltip',
    templateUrl: './tooltip.component.html',
    styleUrls: ['./tooltip.component.scss'],
    imports: [
        NgClass
    ]
})
export class TooltipComponent {
    title = input.required<string>();
    content = input.required<string>();
    color = input<string>();
}
