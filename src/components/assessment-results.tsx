import type { CombinedResults, SocialStyleResultData, CQScores } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { RotateCcw, BrainCircuit, Users, Target, Smile, HelpCircle, BarChartHorizontal, CheckCircle2, TrendingUp, BookOpen } from 'lucide-react';
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip, Legend } from "recharts"
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';

interface AssessmentResultsProps {
  results: CombinedResults;
  onRestart: () => void;
}

const styleDetails = {
    Driver: {
        Icon: Target,
        color: 'text-red-500',
        bgColor: 'bg-red-500/10',
        description: 'Focado em resultados, direto e decidido. Gosta de controle e age com rapidez para atingir objetivos. Pode ser visto como exigente e impaciente.',
        strengths: ['Decidido', 'Eficiente', 'Focado em metas'],
        weaknesses: ['Impaciente', 'Pode ignorar sentimentos', 'Dominador']
    },
    Expressive: {
        Icon: Smile,
        color: 'text-yellow-500',
        bgColor: 'bg-yellow-500/10',
        description: 'Entusiasmado, sociável e otimista. Gosta de interagir, compartilhar ideias e inspirar os outros. Pode ser impulsivo e desorganizado.',
        strengths: ['Criativo', 'Motivador', 'Sociável'],
        weaknesses: ['Impulsivo', 'Desorganizado', 'Pouca atenção a detalhes']
    },
    Amiable: {
        Icon: Users,
        color: 'text-green-500',
        bgColor: 'bg-green-500/10',
        description: 'Calmo, cooperativo e paciente. Valoriza relacionamentos e harmonia. Gosta de apoiar os outros e trabalha bem em equipe. Pode evitar conflitos e demorar a decidir.',
        strengths: ['Colaborativo', 'Bom ouvinte', 'Leal'],
        weaknesses: ['Evita conflitos', 'Indeciso', 'Pode ser passivo']
    },
    Analytical: {
        Icon: BrainCircuit,
        color: 'text-blue-500',
        bgColor: 'bg-blue-500/10',
        description: 'Preciso, lógico e sistemático. Gosta de analisar dados, seguir processos e tomar decisões baseadas em fatos. Pode ser visto como perfeccionista e distante.',
        strengths: ['Preciso', 'Organizado', 'Lógico'],
        weaknesses: ['Perfeccionista', 'Pode ser indeciso', 'Crítico']
    },
    Indeterminado: {
        Icon: HelpCircle,
        color: 'text-gray-500',
        bgColor: 'bg-gray-500/10',
        description: 'Seu estilo de comunicação parece ser uma mistura equilibrada das diferentes características. Isso pode indicar grande flexibilidade e adaptação a diversas situações.',
        strengths: ['Flexível', 'Adaptável'],
        weaknesses: ['Pode ser imprevisível']
    }
};

const ratingColors: Record<string, string> = {
    'Excelente': 'bg-green-500',
    'Bom': 'bg-blue-500',
    'Razoável': 'bg-yellow-500',
    'Atenção recomendada': 'bg-red-500'
};


const SocialStyleResults = ({ results }: { results: SocialStyleResultData }) => {
    const details = styleDetails[results.dominantStyle];
    const chartData = [
        { name: "Assertividade", value: results.assertivenessScore, fill: "hsl(var(--chart-1))" },
        { name: "Responsividade", value: results.responsivenessScore, fill: "hsl(var(--chart-2))" },
    ];

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader className="text-center">
                    <CardTitle className="font-headline text-3xl md:text-4xl">Seu Social Style é</CardTitle>
                    <div className={`mt-4 flex items-center justify-center gap-3 font-headline text-4xl md:text-5xl font-bold ${details.color}`}>
                        <details.Icon className="h-10 w-10" />
                        <h2>{results.dominantStyle}</h2>
                    </div>
                </CardHeader>
                <CardContent className="text-center text-muted-foreground px-8 pb-8">
                   <p>{details.description}</p>
                </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <Card>
                    <CardHeader>
                        <CardTitle className="font-headline text-xl flex items-center gap-2"><BarChartHorizontal/> Pontuações</CardTitle>
                         <CardDescription>Seus níveis de Assertividade e Responsividade.</CardDescription>
                    </CardHeader>
                    <CardContent>
                         <ResponsiveContainer width="100%" height={120}>
                            <BarChart data={chartData} layout="vertical" margin={{ left: 20 }}>
                                <XAxis type="number" domain={[0, 5]} hide />
                                <YAxis type="category" dataKey="name" width={100} tickLine={false} axisLine={false} />
                                <Tooltip cursor={{ fill: 'hsl(var(--muted))' }} />
                                <Bar dataKey="value" radius={[0, 4, 4, 0]} maxBarSize={30}>
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>

                <Card className={details.bgColor}>
                    <CardHeader>
                        <CardTitle className="font-headline text-xl flex items-center gap-2"><CheckCircle2/> Características</CardTitle>
                         <CardDescription>Pontos fortes e a desenvolver do seu estilo.</CardDescription>
                    </CardHeader>
                    <CardContent className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                            <h4 className="font-semibold mb-2">Pontos Fortes</h4>
                            <ul className="list-disc list-inside space-y-1">
                                {details.strengths.map(s => <li key={s}>{s}</li>)}
                            </ul>
                        </div>
                         <div>
                            <h4 className="font-semibold mb-2">Pontos a Desenvolver</h4>
                            <ul className="list-disc list-inside space-y-1">
                                {details.weaknesses.map(w => <li key={w}>{w}</li>)}
                            </ul>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}

const CQResults = ({ results }: { results: CQScores }) => {
    const data = Object.entries(results).map(([name, value]) => ({ name, score: value.score, rating: value.rating }));
    
    return (
        <Card>
            <CardHeader>
                <CardTitle className="font-headline text-3xl md:text-4xl text-center">Seu Quociente de Comunicação (CQ)</CardTitle>
                <CardDescription className="text-center">
                    Uma análise detalhada das suas competências de comunicação.
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                 {data.map(({ name, score, rating }) => (
                    <div key={name} className="space-y-2">
                        <div className="flex justify-between items-center">
                            <p className="font-medium">{name}</p>
                            <div className="flex items-center gap-2">
                                <p className="text-lg font-bold">{name.includes('Situacionais') ? `${score}/25` : score.toFixed(1)}</p>
                                <Badge variant="default" className={`${ratingColors[rating]}`}>{rating}</Badge>
                            </div>
                        </div>
                        <div className="w-full bg-muted rounded-full h-2.5">
                            <div 
                                className={`h-2.5 rounded-full ${ratingColors[rating]}`}
                                style={{ width: `${(score / (name.includes('Situacionais') ? 25 : 5)) * 100}%` }}
                            ></div>
                        </div>
                    </div>
                ))}
            </CardContent>
        </Card>
    );
};


export function AssessmentResults({ results, onRestart }: AssessmentResultsProps) {
    return (
        <div className="animate-in fade-in duration-500 w-full max-w-4xl mx-auto space-y-8">
            <div className="text-center">
                <h1 className="font-headline text-4xl md:text-5xl font-bold">Seus Resultados</h1>
                <p className="text-muted-foreground mt-2 text-lg">Aqui está a análise completa do seu perfil de comunicação.</p>
            </div>

            <Separator />
            
            <section id="social-style">
                <SocialStyleResults results={results.socialStyle} />
            </section>
            
            <Separator />

            <section id="cq-results">
                 <CQResults results={results.cq.scores} />
            </section>
            
            <div className="text-center mt-8">
                <Button variant="outline" onClick={onRestart}>
                    <RotateCcw className="mr-2 h-4 w-4" />
                    Refazer Teste
                </Button>
            </div>
        </div>
    );
}
