import './App.css'
import React from 'react';
import QuickSightEmbed from "./components/quicksight-embed.tsx";
import {BrowserRouter, Route, Routes} from "react-router-dom";
import AppLayout from "./components/app-layout.tsx";

//Console
const ConsolePanel = () => {
    const consoleContentOptions = {
        onMessage: async (messageEvent:any, experienceMetadata:any) => {
            switch (messageEvent.eventName) {
                case 'ERROR_OCCURRED': {
                    console.log("The embedded experience failed loading.");
                    break;
                }
            }
        }
    };
    return (
        <QuickSightEmbed
            title="QuickSight Console"
            experienceType="Console"
            apiEndpoint="/api/quicksightEmbed?experienceType=Console"
            contentOptions={consoleContentOptions}
        />
    );
};

//Dashboard
const DashboardPanel = () => {
    const dashboardSources = [
        {
            name: "Extended sales data dashboard",
            id: "68b911a9-a3fd-4a91-8797-c4d413fddafa"
        },
        {
            name: "Search API Summary",
            id: "06a93244-ce99-4f31-8207-ef39cece81db"
        }
    ];
    const [selectedDashboard, setSelectedDashboard] = React.useState(dashboardSources[0].id);

/*
CHEQ THEME
    {
        "Arn": "arn:aws:quicksight:us-east-1:886889137345:theme/84ca64b5-64ba-4940-b937-fda1d6e2b14b",
        "Name": "Cheq 001",
        "ThemeId": "84ca64b5-64ba-4940-b937-fda1d6e2b14b",
        "LatestVersionNumber": 1,
        "CreatedTime": "2025-01-14T20:15:26.761000+02:00",
        "LastUpdatedTime": "2025-01-14T20:15:26.761000+02:00"
    },
*/

    const dashboardContentOptions = {
        locale: 'en-US',
        toolbarOptions: {
            export: false,
            undoRedo: false,
            reset: false,
        },
    themeOptions: {
        // "preloadThemes": ["arn:aws:quicksight::aws:theme/RAINIER", "arn:aws:quicksight::aws:theme/MIDNIGHT"]
        themeArn: "arn:aws:quicksight:us-east-1:886889137345:theme/84ca64b5-64ba-4940-b937-fda1d6e2b14b"

    },

        attributionOptions: {
            overlayContent: false,
        },
        onMessage: async (messageEvent: any, experienceMetadata: any) => {
            switch (messageEvent.eventName) {
                case 'ERROR_OCCURRED': {
                    console.error('Error rendering dashboard:', messageEvent.message?.errorCode);
                    break;
                }
                default:
                    console.log('Dashboard onMessage event:', messageEvent);
            }
        },
    };

    return (
        <>
            <select 
                value={selectedDashboard}
                onChange={(e) => setSelectedDashboard(e.target.value)}
                style={{ margin: '10px 0', padding: '5px', float: 'left' }}
            >
                {dashboardSources.map((dashboard) => (
                    <option key={dashboard.id} value={dashboard.id}>
                        {dashboard.name}
                    </option>
                ))}
            </select>
    
            <QuickSightEmbed
                key={selectedDashboard} // This will force the component to re-render when the selectedDashboard changes
                title="QuickSight Dashboard"
                experienceType="Dashboard"
                apiEndpoint="/api/quicksightEmbed"
                contentOptions={dashboardContentOptions}
                embedParams={{
                    'selected-dashboard-id': selectedDashboard
                }}
            />
        </>
    );
};

// For Generative Q&A
const GenerativeQnAPanel = () => {

    const topics = [
        {
            name: "Extended sales data topic",
            id: "83miAKnv1Nq06NWFrsMwZElEjZMY3q9g"
        },
        {
            name: "Search API summary topic",
            id: "ubEDsNoonmlC4FZZnyw9MtgBeAldDswg"
        }
    ];

    const [selectedTopic, setSelectedTopic ] = React.useState(topics[0].id);


    const qnaContentOptions = {
        panelOptions: {
            panelType: 'FULL',
            title: 'My Generative Q&A Title',
            showQIcon: false,
        },
        showTopicName: false,
        showPinboard: false,
        allowTopicSelection: false,
        allowFullscreen: false,
        searchPlaceholderText: 'Ask a question...',
        onMessage: async (messageEvent: any, experienceMetadata: any) => {
            switch (messageEvent.eventName) {
                case 'ERROR_OCCURRED': {
                    console.error('An error occurred in Generative QnA:', messageEvent);
                    break;
                }
                default:
                    console.log('Generative QnA onMessage event:', messageEvent);
            }
        },
    };

    return (
        <>
            <select
                value={selectedTopic}
                onChange={(e) => setSelectedTopic(e.target.value)}
                style={{margin: '10px 0', padding: '5px', float: 'left'}}
            >
                {topics.map((topic) => (
                    <option key={topic.id} value={topic.id}>
                        {topic.name}
                    </option>
                ))}
            </select>
            <QuickSightEmbed
                key={selectedTopic} // This will force the component to re-render when the selectedTopic changes
                title="Generative Q&A"
                experienceType="GenerativeQnA"
                apiEndpoint="/api/quicksightEmbed"
                contentOptions={qnaContentOptions}
                embedParams={{
                    'selected-topic-id': selectedTopic
                }}

            />
        </>
    );
};

const AboutPanel = () => {
    return (
        <div>
            <h1>About</h1>
            <p>This is a simple React app that demonstrates embedding QuickSight dashboards and Generative Q&A experiences.</p>
        </div>
    );
}




function App() {
    return (
        <BrowserRouter>
            <AppLayout>
                <Routes>
                    <Route path="/" element={<AboutPanel />} />
                    <Route path="/dashboard" element={<DashboardPanel />} />
                    <Route path="/generative-qna" element={<GenerativeQnAPanel />} />
                    <Route path="/console" element={<ConsolePanel />} />
                </Routes>
            </AppLayout>
        </BrowserRouter>
    );


}

export default App
