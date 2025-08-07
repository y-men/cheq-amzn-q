// quicksight-embed.tsx
import React, { useEffect, useRef } from 'react';
import { createEmbeddingContext } from 'amazon-quicksight-embedding-sdk';
import styles from './quicksight-embed.module.css';

interface QuickSightEmbedProps {
    title: string;
    experienceType: 'Dashboard' | 'GenerativeQnA' | 'Console';
    apiEndpoint: string;
    contentOptions: any;
    showTitle?: boolean;
    className?: string;
    variant?: 'default' | 'minimal' | 'fullscreen';
    embedParams?: Record<string, any>;
}

const QuickSightEmbed: React.FC<QuickSightEmbedProps> = ({
                                                             title,
                                                             experienceType,
                                                             apiEndpoint,
                                                             contentOptions,
                                                             showTitle = true,
                                                             className,
                                                             variant = 'default',
                                                             embedParams = {}
                                                         }) => {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const embedExperience = async () => {
            try {
                const response = await fetch(apiEndpoint, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        experienceType,
                        ...embedParams
                    })
                });

                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }

                const data = await response.json();
                const embedUrl = data.embedUrl;

                if (!embedUrl) {
                    throw new Error('No embed URL returned from server');
                }

                const embeddingContext = await createEmbeddingContext({
                    onChange: (changeEvent, metadata) => {
                        console.log('Embedding Context onChange:', changeEvent, metadata);
                    },
                });

                const frameOptions = {
                    container: containerRef.current!,
                    url: embedUrl,
                    width: '100%',
                    //height: variant === 'fullscreen' ? '100vh' : '800px',
                    height: '100%',  // Changed from fixed height to 100%

                    onChange: (changeEvent: any, metadata: any) => {
                        switch (changeEvent.eventName) {
                            case 'FRAME_MOUNTED':
                                console.log(`The ${experienceType} iframe is mounted`);
                                break;
                            case 'FRAME_LOADED':
                                console.log(`The ${experienceType} iframe has loaded`);
                                break;
                            default:
                                console.log('Frame onChange event:', changeEvent);
                        }
                    },
                };

                if (containerRef.current?.children.length === 0) {
                    if (experienceType === 'Dashboard') {
                        await embeddingContext.embedDashboard(frameOptions, contentOptions);
                    } else if (experienceType === 'GenerativeQnA') {
                        await embeddingContext.embedGenerativeQnA(frameOptions, contentOptions);
                    } else if (experienceType === 'Console') {
                        await embeddingContext.embedConsole(frameOptions, contentOptions);
                    }
                    console.log(`${experienceType} embedding complete!`);
                } else {
                    console.log(`${experienceType} already embedded`);
                }
            } catch (error) {
                console.error(`Error embedding ${experienceType}:`, error);
            }
        };

        embedExperience();
    }, [experienceType, apiEndpoint, contentOptions, variant, embedParams]);

    const containerClasses = [
        styles.container,
        styles[variant],
        className,
    ].filter(Boolean).join(' ');

    return (
        <div className={containerClasses}>
            {showTitle && (
                <h3 className={styles.title}>
                    {title}
                </h3>
            )}
            <div
                ref={containerRef}
                className={styles.embedContainer}
            />
        </div>
    );
};

export default QuickSightEmbed;