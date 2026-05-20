import {
  Component,
  inject,
  OnInit
} from '@angular/core';

import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { ToastrService } from 'ngx-toastr';
import { Setting } from '../../../services/setting';
@Component({
  selector: 'app-setting-form',
  imports: [],
  templateUrl: './setting-form.html',
  styleUrl: './setting-form.css',
})
export class SettingForm { }
