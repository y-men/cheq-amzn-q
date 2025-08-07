import { defineConfig, ViteDevServer } from 'vite';
import react from '@vitejs/plugin-react';
import {
  QuickSightClient,
  GenerateEmbedUrlForAnonymousUserCommand,
  GenerateEmbedUrlForRegisteredUserCommand,
  RegisteredUserEmbeddingExperienceConfiguration
} from '@aws-sdk/client-quicksight';
import dotenv from 'dotenv';

import { fromIni } from '@aws-sdk/credential-provider-ini';

// Load environment variables (e.g., AWS credentials)
dotenv.config();

/*
    "TopicsSummaries": [
        {
            "Arn": "arn:aws:quicksight:us-east-1:886889137345:topic/83miAKnv1Nq06NWFrsMwZElEjZMY3q9g",
            "TopicId": "83miAKnv1Nq06NWFrsMwZElEjZMY3q9g",
            "Name": "Extended sales data topic",
            "UserExperienceVersion": "NEW_READER_EXPERIENCE"
        }
    ],
 */


export default defineConfig({
  plugins: [
    react(),
    {
      name: 'configure-server',
      configureServer(server: ViteDevServer) {
        server.middlewares.use(async (req, res, next) => {
          if (req.url?.startsWith('/api/quicksightEmbed')) {
            // Only proceed if it's a POST request
            if (req.method !== 'POST') {
              res.statusCode = 405; // Method Not Allowed
              return res.end(JSON.stringify({ error: 'Only POST requests are supported' }));
            }

            try {
              // Read POST body
              const buffers = [];
              for await (const chunk of req) {
                buffers.push(chunk);
              }
              const data = Buffer.concat(buffers).toString();
              const params = JSON.parse(data);

              // Default to GenerativeQnA if experienceType is not provided
              const experienceType = params.experienceType ?? 'GenerativeQnA';
              const selectedDashboardId = params['selected-dashboard-id'] ?? null;
              const selectedTopicId = params['selected-topic-id'] ?? null;
              console.log('params:', params);
              console.log('experienceType:', experienceType);
              console.log('selectedDashboardId:', selectedDashboardId);

              try {
                //Create the QuickSight client
                // const qsClient = new QuickSightClient({
                //   region: process.env.AWS_REGION,
                //   credentials: {
                //     accessKeyId: process.env.AWS_ACCESS_KEY_ID || '',
                //     secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || ''
                //   }
                // });

                const qsClient = new QuickSightClient({
                  region: 'us-east-1',
                  credentials: fromIni({ profile: 'cheq-dev-admin' }), // adjust profile name
                });
                console.log('qsClient:', qsClient);
                console.log(`>> QS_USER_ARN_IAM: ${process.env.QS_USER_ARN_IAM}`);

                //Prepare parameters for GenerateEmbedUrlForRegisteredUserCommand
                const userArn =
                //`arn:aws:quicksight:us-east-1:886889137345:user/default/Administrator/yaniv.me@cheq.ai`
                    //TODO: Let's check why we need specifically this user ...
                    process.env.QS_USER_ARN_IAM;
                //const topicArn = process.env.Q_TOPIC_ARN;
                const dashboardId = selectedDashboardId; // Have to pass this in the embedParams
                //process.env.QS_DASHBOARD_ARN?.split('/').pop();
                const topicId = selectedTopicId
                    //topicArn?.split('/').pop();

                console.log(`topicId: ${topicId}`);
                console.log(`userArn: ${userArn}`);

                //Configure the experience according to the experienceType
                let experienceConfiguration;
                switch (experienceType) {
                  case 'Console':
                    experienceConfiguration = {

                      QuickSightConsole: {
                        InitialPath: '/start',
                      },
                    };
                    break;
                  case 'Dashboard':
                    experienceConfiguration = {
                      Dashboard: {
                        InitialDashboardId: dashboardId,
                      },
                    };
                    break;
                  default:
                    experienceConfiguration = {
                      GenerativeQnA: {
                        InitialTopicId: topicId,
                      },
                    };

                }

                const command = new GenerateEmbedUrlForRegisteredUserCommand({
                  AwsAccountId: process.env.AWS_ACCOUNT_ID,
                  SessionLifetimeInMinutes: 60,
                  UserArn: userArn,
                  ExperienceConfiguration: experienceConfiguration,

                  //Restrict embedding to certain domain(s)
                  AllowedDomains: [
                    'http://localhost:5173',  // Vite dev
                    // 'https://cheq-frontend-domain.com'
                  ],
                });

                const result = await qsClient.send(command);
                if (!result.EmbedUrl) {
                  throw new Error('No EmbedUrl returned by QuickSight.');
                }

                //Send the embedUrl back to the frontend
                res.setHeader('Content-Type', 'application/json');
                const embedUrl = result.EmbedUrl;
                console.log('embedUrl:', embedUrl);
                res.end(JSON.stringify({embedUrl: embedUrl}));
              } catch (error) {
                console.error('Error generating registered embed URL:', error);
                res.statusCode = 500;
                res.end(JSON.stringify({error: (error as Error).message}));
              }
            } catch (error) {
              console.error('Error generating registered embed URL:', error);
              res.statusCode = 500;
              res.end(JSON.stringify({error: (error as Error).message}));
            }
          } else {
            next();
          }
        });
      },
    },
  ],
});

