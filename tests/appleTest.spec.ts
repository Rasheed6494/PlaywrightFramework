import { expect, Locator, test } from '@playwright/test';

test.beforeEach('Navigate to apple site',async({page})=>{
await page.setViewportSize({ width: 1920, height: 1080 });
await page.goto('https://www.apple.com/services/',{waitUntil:'load'});


})


test('Validate all video content playing by default on page load -With xpath locator', async ({page})=>{
   // const videosLocator = '//video/parent::div/parent::div/parent::div/parent::div/div[2]/div[2]/button'
    const VIDEO_BUTTON_XPATH = '//video/parent::div/parent::div/parent::div/parent::div/div[2]/div[2]/button';
    const videoButtons: Locator = page.locator(VIDEO_BUTTON_XPATH);
    const count: number = await videoButtons.count();
    console.log(`Found ${count} video contents on page.`);
     for(let i =0;i<count;i++){
        await expect(videoButtons.nth(i)).toHaveAttribute("data-analytics-title", 
            /pause/i, // This regex confirms the presence of "pause" anywhere, ignoring case.
            { timeout: 5000 });
        const value= await videoButtons.nth(i).getAttribute("data-analytics-title");
        console.log(`Video has value ${value}.`);
     }

}
)

test('Validate all video content playing by default on page load - With chained locator', async ({page})=>{
   // const videosLocator = '//video/parent::div/parent::div/parent::div/parent::div/div[2]/div[2]/button'
    //const VIDEO_BUTTON_XPATH = '//video/parent::div/parent::div/parent::div/parent::div/div[2]/div[2]/button';
    const videoContainers = page.locator('div').filter({ has: page.locator('video') });


    const videoButtons: Locator = videoContainers.locator('button');

    //const videoButtons: Locator = page.locator(VIDEO_BUTTON_XPATH);
    const count: number = await videoButtons.count();
    console.log(`Found ${count} video contents on page.`);
     for(let i =0;i<count;i++){
        await expect(videoButtons.nth(i)).toHaveAttribute("data-analytics-title", 
            /pause/i, // This regex confirms the presence of "pause" anywhere, ignoring case.
            { timeout: 5000 });
        const value= await videoButtons.nth(i).getAttribute("data-analytics-title");
        console.log(`Video has value ${value}.`);
     }

}
)

test.only('Validate all videos start playing from the beginning upon scrolling into view', async ({ page }) => {
    
    const videoContainers = page.locator('div').filter({ has: page.locator('video') });
    const videoElements: Locator = videoContainers.locator('video');


    const videoButtons: Locator = videoContainers.locator('button');
    const count: number = await videoButtons.count();
    console.log(`Found ${count} video contents on page.`);
     for(let i =0;i<count;i++){
        await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
        console.log("scrolled to bottom of page")
        await videoElements.nth(i).scrollIntoViewIfNeeded();
        console.log("scrolled to video content of page")
        expect(await getCurrentVideoTime(videoElements.nth(i))).toEqual(0);

    }
        
     
});





async function getCurrentVideoTime(videoLocator: Locator): Promise<number> {
    
    const currentTime: number = await videoLocator.evaluate(
        (video) => {
            return (video as HTMLVideoElement).currentTime;
        }
    );
    
    return currentTime;
}