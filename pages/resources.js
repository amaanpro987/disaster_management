import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, Book, Video, FileText, Globe } from "lucide-react";

const resources = [
    {
        type: 'guideline',
        title: 'NDMA Guidelines for School Safety',
        source: 'National Disaster Management Authority',
        icon: <Book className="w-8 h-8 text-blue-600"/>,
        url: '#'
    },
    {
        type: 'guideline',
        title: 'UNDRR Sendai Framework',
        source: 'United Nations Office for Disaster Risk Reduction',
        icon: <Globe className="w-8 h-8 text-green-600"/>,
        url: '#'
    },
    {
        type: 'pdf',
        title: 'Earthquake Safety Poster',
        source: 'Downloadable PDF',
        icon: <FileText className="w-8 h-8 text-red-600"/>,
        url: '#'
    },
    {
        type: 'pdf',
        title: 'Flood Preparedness Checklist',
        source: 'Downloadable PDF',
        icon: <FileText className="w-8 h-8 text-red-600"/>,
        url: '#'
    }
];

const videos = [
    { title: 'How to use a fire extinguisher', thumbnail: 'https://img.youtube.com/vi/Mh_b6n42-Yw/0.jpg' },
    { title: 'Family emergency plan', thumbnail: 'https://img.youtube.com/vi/yOPyK58x9vA/0.jpg' },
    { title: 'Cyclone preparedness at home', thumbnail: 'https://img.youtube.com/vi/lJgWvj3-2-w/0.jpg' }
];

export default function Resources() {
    return (
        <div className="p-4 md:p-8 bg-gradient-to-br from-gray-50 to-pink-50 min-h-screen">
            <div className="max-w-7xl mx-auto">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900">
                        Resources & Downloads
                    </h1>
                    <p className="text-gray-600">Official guidelines, awareness materials, and helpful videos.</p>
                </div>

                <div className="grid lg:grid-cols-2 gap-8">
                    <div>
                        <Card className="border-0 shadow-lg" style={{backgroundColor: '#EFC3CA11'}}>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2 text-blue-600"><Book/> Guidelines & PDFs</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                {resources.map((res, index) => (
                                    <div key={index} className="flex items-center justify-between p-4 rounded-lg transition-all duration-300 hover:scale-102 hover:shadow-md" style={{backgroundColor: index % 2 === 0 ? '#EFC3CA22' : 'white'}}>
                                        <div className="flex items-center gap-4">
                                            {res.icon}
                                            <div>
                                                <p className="font-semibold">{res.title}</p>
                                                <p className="text-sm text-gray-500">{res.source}</p>
                                            </div>
                                        </div>
                                        <Button asChild variant="outline" className="hover:bg-blue-50 shadow-sm" style={{"--hover-bg": "#EFC3CA44"}}>
                                            <a href={res.url} target="_blank" rel="noopener noreferrer">
                                                <Download className="w-4 h-4 mr-2"/>
                                                {res.type === 'guideline' ? 'Read' : 'Download'}
                                            </a>
                                        </Button>
                                    </div>
                                ))}
                            </CardContent>
                        </Card>
                    </div>

                    <div>
                        <Card className="border-0 shadow-lg">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2 text-green-600"><Video/> Awareness Videos</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                {videos.map((video, index) => (
                                    <div key={index} className="flex items-center gap-4 p-3 rounded-lg transition-all duration-300 hover:scale-102 hover:shadow-md" style={{backgroundColor: '#EFC3CA22'}}>
                                        <img src={video.thumbnail} alt={video.title} className="w-32 h-20 object-cover rounded-lg shadow-md"/>
                                        <p className="font-medium text-gray-800">{video.title}</p>
                                    </div>
                                ))}
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    );
}