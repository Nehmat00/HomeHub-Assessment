# HomeHub-Assessment

## HomeHub Overview
Homehub is a website where users can share their own tips or browse tips from others ranging from lifehacks to DIY to larger home projects. This website is aimed at homeowners or beginners that are interested in DIY projects.
## Useful Features
- Browsing tips ranging from Projects to life hacks to DIYS!
- Users can browse by particular categories such as projects for kitches, bathrooms, living rooms or gardens. DIY projects such as painting, carpentry and helpful repairs. Life hacks for storage, cleaning and more!
- Homehub is aimed at beginners looking for home projects! We have a sort cost feature that can help beginners find a project that may suit their budget. 
- Users can like projects that they find useful. 

## Installation Steps 
- Download Zip file 
- Extract Zip 
- Click Homehub.HTML to open in your browser

## About prototype
- This prototype was built with javascript, CSS and html it is a frontend demo only and does not store any data in a database.
- Prototype uses mock data (Created structure myself but used AI to generate sample entries. I reviewed and edited the generated entries before use.)
- No data inputted is stored and disappears after a refresh. 
## Safety Disclaimers
- ⚠️ Disclaimer is displayed on certain projects that may cause harm if not handled by a professional.
- These dangers involve: (Gas, Electricity, Structural work, Chemicals)

## Plan adjustments
My original plan was to also include an extra two features:
- F16: Book-marking projects to save.
- F05: A detailed page for each project 
- Due to time constraints I was unable to implement these features and had to keep my scope tight therefore only focusing features I could implement in time. 
## Project Timeline

| Day | Task | Completion |
|---|---|---|
| Sun 29 |F01 and F02 basic testing basic css and html and java mock data readme created and tables|Done|
| Mon 30| F03, F04, F08 with basic testing |Done|
| Tue Dec 1|F06, F12 and F06 with basic testing |Done |
| Wed Dec 2 |Debugging finish readme documentation  |  |
| Thu Dec 3| Final testing with proof  | |
| Fri Dec 4| Prepare for submitting final checks | |
| Sat Dec 5 |Submission| |



## Feature Justifications
| Feature | Name | Why |
|---|---|---|
| F01 |Homepage| |
| F02 |Category browsing  | |
| F03|Keyword search  | |
| F04 |Cost sort |  |
| F06|Tip Submission |  |
| F08|Navigation (Desktop and Mobile)  | |
| F12 |Likes | |
| F13 |About| |
| F13 |Contact Form | |

## Testing 

| Feature ID | What is being tested | Expected result | Actual result with test | Pass/Fail |
|------------|----------------------|-----------------|---------------|-----------|
| F01 | Open the page and scroll to Featured | One card is shown for each item in the data array | Cards Display on website successfully | Pass |
| F01 |Useful entry points  | Entry points such as browse projects works | Submit tips and life hacks responding now when clicked|Pass  |
| F01 |Safety warning  | Safety warning displays with appropriate warning | Displays correctly | Pass |
| F02 |Category browsing  |Click the category links leading to that category  | Links take you to that section with appropriate cards  |Pass |
| F02 |Sub-Category browsing  |Click the sub-category links filter for subcategory | clicking link filters main category successfully  |Pass |
| F03 |Search Bar filtering |Search "PAINT" in capitals |Displays cards with key term paint  |Pass |
| F03 |Search Bar filtering |Search "123" (numbers only)  |List stays as it is |Pass |
| F03 |Search Bar filtering |Search "120" (Valid cost and time search)  |Works shows cards with a cost or time equal to 120 |Pass |
| F03 |Search Bar filtering |Search empty text   |List stays as it is   |Pass |
| F03 |Search Bar filtering | Search "zzz"  |List stays as it is  |Pass |
| F04 |Filter Costs |Filter Costs Ascending | Clicked filter sorts costs in seperate division in ascending order |Pass|
| F04 |Filter Costs  |Filter Costs Descending  |Clicked filter sorts costs in seperate division in descending order |Pass|
| F04 |Filter Costs|No filter applied (unsort cards)  |Clicked filter unsorts cards in division |Pass|
| F08 |Navigation | Full navigation bar visible, menu button hidden |Drop down menu hover works can click subcategories and main categories | Pass |
| F08 |Navigation | Menu opens when  menu clicked (Mobile)| Menu opens when mobile menu clicked |Pass|
| F08 |Navigation | Sub-Menus open when main category clicked (Mobile)|Sub-Menus show can click desired subcategory |Pass|
| F06 |Submission form |No fields inputted should show a display prompt | shows a message instructing user to enter details |Pass |
| F06 |Submission form |Project sent displays when form is filled out with appropriate values and submitted| shows a project submitted message to user |Pass |
| F06 |Submission form |Project should not allow numbers less than or equal to 0 for time and cost|Dosent allow null or negative numbers for either time or cost |Pass |
| F06 |Submission form |card should show in matching category|card shows in matching category|Pass |
| F06 |Submission form |card should be added to the website with the matching details | works displays card with appropriate details|Pass|
| F06 |Submission form |user can select a warning which displays (if theres no warning no warning should display)| Warning function works no warning displayed if no warning is selected|Pass|
| F12 |Likes |Likes display on each card|works like button displays on every card |Pass|
| F12 |Likes |Like cards individually like count:1 |works can indivually like updated count|Pass |
| F12 |Likes |Unlike cards individually like count:0 |works can indivually unlike updated count |Pass |
| F12 |Likes |all cards load unliked|works all cards initally load all unliked |Pass |
| F13 |About page displays  | About page displays | Displays correctly and easily readable when Homehub.html is opened| Pass |
| F13 |Contact Form | | |  |
| F13 |Contact Form | | |  |
| F13 |Contact Form | | |  |
| F13 |Contact Form | | |  |


## Legal and Ethical considerations

## Backend Proposal


## GIT evidence

## AI Declaration