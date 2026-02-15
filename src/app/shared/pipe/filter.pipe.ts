import { Pipe, PipeTransform } from "@angular/core";
import { IPlayer } from "../models/player";


@Pipe({
    name: 'filter'
})

export class FilterPipe implements PipeTransform{
     
    transform(arr: IPlayer[], searchValue: string):IPlayer[] {
       if(!searchValue){
         return arr
       }if(!arr){
        return []
       }
       let filterArr = arr.filter(player=>(player.team.concat(player.name).concat(player.role).toLowerCase()).includes(searchValue.toLowerCase()))
       return filterArr
    }
}