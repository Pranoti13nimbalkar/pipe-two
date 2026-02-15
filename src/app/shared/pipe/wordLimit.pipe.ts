import { Pipe, PipeTransform } from "@angular/core";

@Pipe({
    name: 'wordLimit'
})

export class WordlimitPipe implements PipeTransform{

    transform(value: string,limit:number= 10): string {
        return value.split(' ').splice(0, limit).join(' ')+ '...'
    }
}