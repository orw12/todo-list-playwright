const { expect } = require('@playwright/test');
exports.MoviePage = class MoviePage{
constructor(page){
    this.page=page;
    this.actualMovieName = page.locator("span[class='hero__primary-text']");
    this.actualMovieGrade = page.locator('span[class="sc-d541859f-1 imUuxf"]');
   
}
async checkMovieName(expectedMovieName){
    const actualMovieNameText = await this.actualMovieName.innerText();
        await expect (actualMovieNameText).toEqual(expectedMovieName);
        console.log(`Movie text is: ${actualMovieNameText}`)
    }

async checkMovieGrade(expectedMovieGrade){
    const actualMovieGradeText = await this.actualMovieGrade.first().innerText();
    const actualCaptainAmericaMovieGrade = parseFloat(actualMovieGradeText);
        await expect (actualCaptainAmericaMovieGrade).toEqual(expectedMovieGrade);
        console.log(`Movie grade is: ${actualCaptainAmericaMovieGrade}`)
    }
}