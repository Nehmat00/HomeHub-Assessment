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
| F01 |Homepage|Informs users about the site and what its use is helpful for new users |
| F02 |Category browsing  |Allows users to find projects based on type such as kitchens or bathrooms |
| F03|Keyword search  |Users want to look for something specific searching is faster than scrolling through a category |
| F04 |Cost sort |Finding a project within a users budget range  |
| F06|Tip Submission |Sharing ideas platform is community-driven |
| F08|Navigation (Desktop and Mobile) |For accesibility purposes increase in users some may use mobile devices instead of desktop|
| F12 |Likes |Users can like useful tips to help other users |
| F13 |About| Tells user information about the site before using it |
| F13 |Contact Form |Allows users to communicate their concerns or suggest features |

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
| F13 |Contact Form |Empty fields display prompts | Displays messaging to check fields (name > 2 characters) or input appropriate number for cost and time |Pass  |
| F13 |Contact Form |Form should accept correct format email | Displays prompt message to check email uses regex to verify email formatting| Pass |
| F13 |Contact Form |Form should display acceptance message |Displays thank you message with (DEMO ONLY) | Pass |
| F13 |Contact Form |User should be able to pick a reason from drop down or write their own or both cannot leave both blank |Works user can select other and write a reason or select from dropdown | Pass |

### Testing with evidence
| Feature ID | Feature name | Screenshot| 
|------------|----------------------|---------------|
| F01 |Homepage  | [Homepage](TestingEvidence/F01-Homepage.png) [entrypoints](TestingEvidence/F01-entrypoints.png) [entrypoints (clicked)](TestingEvidence/F01-entrypoints2.png) [warning](TestingEvidence/F01-warning.png)|
| F02 |Category browsing |[ProjectsSubcategories](TestingEvidence/F02-ProjectSubcategories.png) [DIYSubcategories](TestingEvidence/F02-diySubcategories.png)  [LifehacksSubcategories](TestingEvidence/F02-lifehacksSubcategories.png)  [Projects](TestingEvidence/F02-Projects.png)  [DIY](TestingEvidence/F02-DIY.png) [Lifehacks](TestingEvidence/F02-lifehacks.png)    |
| F03 |Search filter  |[Capitals](TestingEvidence/F03-capitals.png)  [Empty](TestingEvidence/F03-empty.png) [random numbers](TestingEvidence/F03-numbers.png)  [valid number](TestingEvidence/F03-numbers2.png) [letters](TestingEvidence/F03-letters.png)|
| F04 |Cost filter  |[nofilter](TestingEvidence/F04-NoFilter.png)  [ascending](TestingEvidence/F04-ascend.png) [descending](TestingEvidence/F04-descend.png) |
| F06 |Tip Submission  |[Cost=0](TestingEvidence/F06-Cost0.png) [NegativeCost](TestingEvidence/F06-CostNegative.png)  [Empty](TestingEvidence/F06-empty.png) [nowarning](TestingEvidence/F06-nowarning.png)  [success](TestingEvidence/F06-success.png) [warning](TestingEvidence/F06-warningcard.png)   |
| F08 |Navigation  |[Desktop](TestingEvidence/F08-desktop.png)  [Mobile](TestingEvidence/F08-mobile.png) [Mobile(open)](TestingEvidence/F08-Mobile(open).png)     |
| F12 |Likes  |[Nolikes](TestingEvidence/F12-nolikes.png)  [like](TestingEvidence/F12-Likeone.png) [likeMultiple](TestingEvidence/F12-Likemultiple.png) [unlike](TestingEvidence/F12-unlike.png)    |
| F13 |About and contact  |[Empty](TestingEvidence/F13-Empty.png)  [InvalidEmail](TestingEvidence/F13-Invalidemail.png) [@abc123](TestingEvidence/F13-Invalidemail2.png) [Noreason](TestingEvidence/F13-Noreason.png)   [success](TestingEvidence/F13-success.png)  |






## Risk asssesment 

| Risk | Likelihood | Impact | Solution |
|---|---|---|---|
| Attempt dangerous projects without a professional |Medium  |High |Adding warning labels on cards to inform user |  
| Accessiblity issues on mobile |Medium|High | Adding a nav bar for mobile users|  
| Bug causing feature to break | Medium |High |Edge case testing with evidence of functionaility|  
| Innapropriate content on site |Low (High on live site) |High |Adding a report function |  
| Malicious input on forms or search terms |Medium  |High |Form validation using regex to check inputs against a set of characters avoid cross site scripting with textContent instead of innerHTML|  
| Short amount of time for project |Medium| High|Keeping scope tight focusing on core features  |
| Personal data collection|Low (High on live site)|High |Storing data securely following data protection(2018) and GDPR laws|  

## Legal and Ethical considerations
- **Data collection:** With a live version the forms would collect data such as names and emails however this data will be stored securely to prevent breaches and follow the data protection (2018) law and GDPR.

- Users can ask for their data to be removed and data will be collected with the users consent beforehand. Data will only be held for a certain amount of time. 

 - **User-content:** Warning labels are included as some projects may involve handling of electricity, gas or chemicals or involve dangerous structural work.

 - **Accessibility:** Form includes both mobile and desktop use. This platform uses a font and colours that are easily readable. Clear labels guide users on how to use the website such as error messages.

## Backend Proposal
### Server-side framework: Node.js with Express
- **Why:**  Its in the same language as my front-end making it a more convenient choice

- **Alternative considered:** Django was my alternative however I would have to use python

- **Trade-off:** Django comes with security protections and form handling. With Node.js I would have to add validation and security myself for the middleware

### Database: MongoDB

- **Why:** I have past experience with using MongoDB my array is structed in the same way as a MongoDB database and therefore would be less of a learning curve. POSTgreSQL has advanced features that would take longer to learn. MongoDB is more beginner friendly.


- **Alternative considered:** POSTgreSQL as it is designed to force connections between data making it better suited for larger amounts of data


- **Trade-off:** POSTgreSQL would be better suited if my website grew in size as this database handles structured data compared to MongoDB
### Integration approach
- **API style:** My Front end would communicate with the backend using and express server which fetches the data from my MongoDB database

- **Endpoints:**
- GET returns projects from all categories displays it on page 
- POST recieve data from contact forms, storing liked projects and for the submit tip form


- **Storing data from features:** Liked projects, both submit and contact forms would have to be stored in a database without this data would be lost after a refresh. 

### Deployment  
- **Hosting:** Pages would be hosted on Github Pages, Database would be managed on MongoDB, Express API would be hosted on HostStinger with their business plan.
- **Traffic:** Data recieved by the forms would have to be encrypted for security so HTTPS would be the best choice
- **Backups:** Databases would be backed up regularly so recently submitted tips are stored securely. 
- **Maintenance:** libraries and modules would have to be updated often to patch security flaws. 
### Security

- **Preventions:** Santizing user content such as using regexes to check for a pattern of character letters and symbols certain characters are not allowed.Using textContent instead of innerHTML prevents cross-side scripting attacks.

- **Rate-limiting:**  Preventing DD0S attacks limits amount of content a user can send prevents server overloading

- **Logins:** If website grew in size POSTgreSQL would be better suited as it forces relationships between data and is used for structed data instead of unstructed data. 
## GIT evidence


## AI Declaration

I used Claude and Gemini to help with: 

- **Debugging:** Finding errors in my code
- **Understanding the project features:** Understanding what the feature was and an idea to get started 
- **Name matching issues:** HTML and javascript naming elements didnt match
- **Code structure issues:** Fixing bugs caused by the structure and placement of code



