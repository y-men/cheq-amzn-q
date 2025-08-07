# AWS QuickSight embedding in React

## TODO
#### UI
- [ ] Theaming of the content 
- [ ] Console experience
- [ ] Embedding experience
- [ ] Embedding with filters
- [ ] Embedding with parameters
- [ ] Embedding with actions
#### More ...

- [ ] Error handling in service + Ui
- [ ] Create additional dataset and topic with cheq s3 data
- [ ] Selecting a topic in the UI 
- [ ] Check why sample dashboard does not take all screen]


## Environment setup and discovery

### Topics 
List all topics in the account: 
```
aws quicksight list-topics --aws-account-id 886889137345  --region us-east-1 --profile cheq-dev-admin | cat 
{
    "Status": 200,
    "TopicsSummaries": [
        {
            "Arn": "arn:aws:quicksight:us-east-1:886889137345:topic/83miAKnv1Nq06NWFrsMwZElEjZMY3q9g",
            "TopicId": "83miAKnv1Nq06NWFrsMwZElEjZMY3q9g",
            "Name": "Extended sales data topic",
            "UserExperienceVersion": "NEW_READER_EXPERIENCE"
        },
        {
            "Arn": "arn:aws:quicksight:us-east-1:886889137345:topic/BQv6sIrgUGjpRPcVzo7oC8g7v3CEOrtp",
            "TopicId": "BQv6sIrgUGjpRPcVzo7oC8g7v3CEOrtp",
            "Name": "Search API topic",
            "UserExperienceVersion": "NEW_READER_EXPERIENCE"
        },
        {
            "Arn": "arn:aws:quicksight:us-east-1:886889137345:topic/FTbuJ0cn8pOCJdyvXYQYfjqdV2rnDfJi",
            "TopicId": "FTbuJ0cn8pOCJdyvXYQYfjqdV2rnDfJi",
            "Name": "Search API summary topic",
            "UserExperienceVersion": "LEGACY"
        },
        {
            "Arn": "arn:aws:quicksight:us-east-1:886889137345:topic/WvWHQMpH8GLhKjNGwkE0GHanDJ0zykdp",
            "TopicId": "WvWHQMpH8GLhKjNGwkE0GHanDJ0zykdp",
            "Name": "Search API summary topic Copy 1",
            "UserExperienceVersion": "NEW_READER_EXPERIENCE"
        }
    ],
    "RequestId": "65404e71-8233-4ad3-a83a-63b5a7eaf760"
}
```
### Dashboards
List all dashboards in the account: 
```
aws quicksight list-dashboards --aws-account-id 886889137345  --region us-east-1 --profile cheq-dev-admin | cat
{
    "DashboardSummaryList": [
        {
            "Arn": "arn:aws:quicksight:us-east-1:886889137345:dashboard/06a93244-ce99-4f31-8207-ef39cece81db",
            "DashboardId": "06a93244-ce99-4f31-8207-ef39cece81db",
            "Name": "Search API Summary",
            "CreatedTime": "2025-02-02T15:20:06.001000+02:00",
            "LastUpdatedTime": "2025-02-02T15:21:28.253000+02:00",
            "PublishedVersionNumber": 2,
            "LastPublishedTime": "2025-02-02T15:20:06.001000+02:00"
        },
        {
            "Arn": "arn:aws:quicksight:us-east-1:886889137345:dashboard/2794ab56-be56-4966-a1ad-32ed199d1111",
            "DashboardId": "2794ab56-be56-4966-a1ad-32ed199d1111",
            "Name": "Interactive Table",
            "CreatedTime": "2024-10-28T00:26:01.553000+02:00",
            "LastUpdatedTime": "2024-10-29T19:29:00.983000+02:00",
            "PublishedVersionNumber": 4,
            "LastPublishedTime": "2024-10-28T00:26:01.553000+02:00"
        },
        {
            "Arn": "arn:aws:quicksight:us-east-1:886889137345:dashboard/68b911a9-a3fd-4a91-8797-c4d413fddafa",
            "DashboardId": "68b911a9-a3fd-4a91-8797-c4d413fddafa",
            "Name": "Extended sales data",
            "CreatedTime": "2025-01-06T20:13:50.868000+02:00",
            "LastUpdatedTime": "2025-01-14T18:45:23.519000+02:00",
            "PublishedVersionNumber": 2,
            "LastPublishedTime": "2025-01-06T20:13:50.868000+02:00"
        },
        {
            "Arn": "arn:aws:quicksight:us-east-1:886889137345:dashboard/fa336ca6-9237-4592-8e05-3767b623837d",
            "DashboardId": "fa336ca6-9237-4592-8e05-3767b623837d",
            "Name": "cheq-ea-1",
            "CreatedTime": "2024-09-11T20:49:40.771000+03:00",
            "LastUpdatedTime": "2024-09-11T20:50:27.884000+03:00",
            "PublishedVersionNumber": 2,
            "LastPublishedTime": "2024-09-11T20:49:40.771000+03:00"
        }
    ],
    "Status": 200,
    "RequestId": "3b87ab6b-fd99-43f4-83ab-b3395c46797d"
}
```



---
# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type aware lint rules:

- Configure the top-level `parserOptions` property like this:

```js
export default tseslint.config({
  languageOptions: {
    // other options...
    parserOptions: {
      project: ['./tsconfig.node.json', './tsconfig.app.json'],
      tsconfigRootDir: import.meta.dirname,
    },
  },
})
```

- Replace `tseslint.configs.recommended` to `tseslint.configs.recommendedTypeChecked` or `tseslint.configs.strictTypeChecked`
- Optionally add `...tseslint.configs.stylisticTypeChecked`
- Install [eslint-plugin-react](https://github.com/jsx-eslint/eslint-plugin-react) and update the config:

```js
// eslint.config.js
import react from 'eslint-plugin-react'

export default tseslint.config({
  // Set the react version
  settings: { react: { version: '18.3' } },
  plugins: {
    // Add the react plugin
    react,
  },
  rules: {
    // other rules...
    // Enable its recommended rules
    ...react.configs.recommended.rules,
    ...react.configs['jsx-runtime'].rules,
  },
})
```
