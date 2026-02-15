import { Component } from '@angular/core';
import { IPlayer } from './shared/models/player';
import { playerArr } from './shared/consts/players';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'pipe-two';
  title1:string= 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis, dicta. Voluptatibus esse deserunt eius natus hic dolores dolorum dolor rem.'

newPlayerArr : IPlayer[] = playerArr
searchedValue: string = '';
optionSearched: string= 'By Name'
optionArr: string[]=['By Name', 'By Team', 'By ROle']
}
