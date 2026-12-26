const {test,expect}=require('@playwright/test');
test('shared campaign, map, facilitator prompts and final report work',async({page})=>{
 const errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto('/');
 await page.getByRole('link',{name:'Shared river campaign'}).click();await expect(page.locator('#title')).toBeVisible();
 await page.locator('#facilitator').check();await expect(page.locator('#discussion')).toBeVisible();
 for(let i=0;i<5;i++){await page.locator('#options button:enabled').first().click();await expect(page.locator('#feedback')).not.toBeEmpty();await page.locator('#next').click();}
 await expect(page.locator('#report')).toBeVisible();await expect(page.locator('#review li')).toHaveCount(5);
 for(const id of ['wetland','campus','corridor','fish','community']){await page.locator('#'+id).click();await expect(page.locator('#'+id)).toHaveAttribute('aria-pressed','true');await expect(page.locator('#place-info')).not.toBeEmpty();}
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);expect(errors).toEqual([]);
 page.once('dialog',d=>d.accept());await page.locator('#reset').click();await expect(page.locator('#step')).toContainText('Decision 1');await expect(page.locator('#budget')).toHaveText('10');
});
test('keyboard choice and resource reserve',async({page})=>{
 await page.goto('/campaign.html');await page.locator('#options button').first().focus();await page.keyboard.press('Enter');await expect(page.locator('#next')).toBeFocused();await page.keyboard.press('Enter');
 await expect(page.locator('#title')).toBeFocused();await page.locator('#options button').first().click();await page.locator('#next').click();
 await expect(page.locator('#options button').first()).toBeDisabled();await expect(page.locator('#options button').last()).toBeEnabled();
});
