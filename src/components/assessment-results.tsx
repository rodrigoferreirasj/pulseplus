
import type { CombinedResults, SocialStyleResultData, CQScores, UserInfo } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { RotateCcw, BrainCircuit, Users, Target, Smile, HelpCircle, CheckCircle2, BarChartHorizontal, Printer, Building, Briefcase } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';

interface AssessmentResultsProps {
  results: CombinedResults;
  userInfo: UserInfo;
  onRestart: () => void;
}

const handlePrint = () => {
    window.print();
};

const styleDetails = {
    Dominante: {
        Icon: Target,
        color: 'text-red-400',
        bgColor: 'bg-red-500/10',
        description: 'Focado em resultados, direto e decidido. Gosta de controle e age com rapidez para atingir objetivos. Pode ser visto como exigente e impaciente.',
        strengths: ['Decidido', 'Eficiente', 'Focado em metas'],
        weaknesses: ['Impaciente', 'Pode ignorar sentimentos', 'Dominador']
    },
    Expressivo: {
        Icon: Smile,
        color: 'text-yellow-400',
        bgColor: 'bg-yellow-500/10',
        description: 'Entusiasmado, sociável e otimista. Gosta de interagir, compartilhar ideias e inspirar os outros. Pode ser impulsivo e desorganizado.',
        strengths: ['Criativo', 'Motivador', 'Sociável'],
        weaknesses: ['Impulsivo', 'Desorganizado', 'Pouca atenção a detalhes']
    },
    Afável: {
        Icon: Users,
        color: 'text-green-400',
        bgColor: 'bg-green-500/10',
        description: 'Calmo, cooperativo e paciente. Valoriza relacionamentos e harmonia. Gosta de apoiar os outros e trabalha bem em equipe. Pode evitar conflitos e demorar a decidir.',
        strengths: ['Colaborativo', 'Bom ouvinte', 'Leal'],
        weaknesses: ['Evita conflitos', 'Indeciso', 'Pode ser passivo']
    },
    Analítico: {
        Icon: BrainCircuit,
        color: 'text-blue-400',
        bgColor: 'bg-blue-500/10',
        description: 'Preciso, lógico e sistemático. Gosta de analisar dados, seguir processos e tomar decisões baseadas em fatos. Pode ser visto como perfeccionista e distante.',
        strengths: ['Preciso', 'Organizado', 'Lógico'],
        weaknesses: ['Perfeccionista', 'Pode ser indeciso', 'Crítico']
    },
    Indeterminado: {
        Icon: HelpCircle,
        color: 'text-gray-400',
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

const cqDimensionDetails: Record<string, string> = {
    'Escuta e Interpretação': 'Sua capacidade de ouvir ativamente, entender e reter informações.',
    'Clareza na Comunicação': 'Quão bem você estrutura e transmite suas ideias de forma objetiva.',
    'Comunicação Não-Verbal e Entonação': 'O uso de gestos, postura e tom de voz para reforçar sua mensagem.',
    'Empatia e Sensibilidade': 'Sua habilidade de reconhecer e se conectar com as emoções dos outros.',
    'Feedback e Assertividade': 'Como você dá e recebe feedback, e defende suas necessidades de forma construtiva.',
    'Situações Comportamentais (CQ)': 'Sua performance em cenários práticos de comunicação interpessoal.',
}

const getPortugueseStyle = (style: 'Driver' | 'Expressive' | 'Amiable' | 'Analytical' | 'Indeterminado'): keyof typeof styleDetails => {
    switch(style) {
        case 'Driver': return 'Dominante';
        case 'Expressive': return 'Expressivo';
        case 'Amiable': return 'Afável';
        case 'Analytical': return 'Analítico';
        default: return 'Indeterminado';
    }
}


const SocialStyleResults = ({ results }: { results: SocialStyleResultData }) => {
    const dominantStylePT = getPortugueseStyle(results.dominantStyle);
    const details = styleDetails[dominantStylePT];
    const chartData = [
        { name: "Assertividade", value: results.assertivenessScore },
        { name: "Responsividade", value: results.responsivenessScore },
    ];

    return (
        <Card className="bg-card text-card-foreground">
            <CardHeader className="text-center">
                <CardTitle className="font-headline text-3xl md:text-4xl">Seu Social Style</CardTitle>
                <div className={`mt-4 flex items-center justify-center gap-3 font-headline text-4xl md:text-5xl font-bold ${details.color}`}>
                    <details.Icon className="h-10 w-10" />
                    <h2>{dominantStylePT}</h2>
                </div>
            </CardHeader>
            <CardContent className="text-center text-card-foreground/80 px-8 pb-8">
               <p>{details.description}</p>
            </CardContent>

            <Separator className="bg-border" />

            <CardContent className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div className="space-y-4">
                    <CardTitle className="font-headline text-xl flex items-center gap-2"><BarChartHorizontal/> Dimensões</CardTitle>
                    <div className="space-y-3">
                    {chartData.map(item => (
                        <div key={item.name}>
                             <div className="flex justify-between items-baseline mb-1">
                                <span className="text-sm font-medium">{item.name}</span>
                                <span className="text-lg font-bold text-primary">{item.value.toFixed(1)}</span>
                            </div>
                            <div className="w-full bg-muted rounded-full h-4 relative">
                                <div 
                                    className="h-4 rounded-full bg-primary"
                                    style={{ width: `${(item.value / 5) * 100}%` }}
                                />
                            </div>
                        </div>
                    ))}
                    </div>
                </div>

                <div className={`p-4 rounded-lg ${details.bgColor}`}>
                    <CardTitle className="font-headline text-xl flex items-center gap-2 mb-3"><CheckCircle2/> Características</CardTitle>
                    <div className="grid grid-cols-2 gap-4 text-sm text-card-foreground">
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
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}

const CQResults = ({ results }: { results: CQScores }) => {
    const data = Object.entries(results).map(([name, value]) => ({ name, score: value.score, rating: value.rating }));
    
    return (
        <Card className="bg-card text-card-foreground">
            <CardHeader>
                <CardTitle className="font-headline text-3xl md:text-4xl text-center">Seu Quociente de Comunicação (CQ)</CardTitle>
                <CardDescription className="text-center text-card-foreground/80">
                    Uma análise detalhada das suas competências de comunicação.
                </CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                 {data.map(({ name, score, rating }) => (
                    <div key={name} className="p-4 rounded-lg bg-muted/50 border border-border flex flex-col justify-between">
                        <div>
                            <div className="flex justify-between items-start mb-2">
                                <p className="font-semibold text-base">{name}</p>
                                <Badge variant="default" className={`${ratingColors[rating]}`}>{rating}</Badge>
                            </div>
                             <p className="text-sm text-card-foreground/70 mb-4">{cqDimensionDetails[name]}</p>
                        </div>
                        
                        <div className="space-y-2">
                             <p className="text-right text-2xl font-bold text-primary">{score.toFixed(1)}<span className="text-sm font-normal text-card-foreground/70">/5</span></p>
                            <div className="w-full bg-border rounded-full h-2.5">
                                <div 
                                    className={`h-2.5 rounded-full ${ratingColors[rating]}`}
                                    style={{ width: `${(score / 5) * 100}%` }}
                                ></div>
                            </div>
                        </div>
                    </div>
                ))}
            </CardContent>
        </Card>
    );
};


export function AssessmentResults({ results, userInfo, onRestart }: AssessmentResultsProps) {
    return (
        <div className="animate-in fade-in duration-500 w-full max-w-6xl mx-auto space-y-8">
            <div className="text-center space-y-4">
                <h1 className="font-headline text-4xl md:text-5xl font-bold">Seus Resultados</h1>
                
                <Card className='max-w-2xl mx-auto bg-card text-card-foreground border-border'>
                    <CardContent className='p-6 text-left'>
                        <h2 className='font-headline text-2xl text-primary'>{`${userInfo.firstName} ${userInfo.lastName}`}</h2>
                        <div className='flex items-center gap-4 mt-2 text-card-foreground/80'>
                           <p className='flex items-center gap-2'><Building className="h-4 w-4"/> {userInfo.company}</p>
                           <p className='flex items-center gap-2'><Briefcase className="h-4 w-4"/> {userInfo.role}</p>
                        </div>
                    </CardContent>
                </Card>

                <p className="text-muted-foreground text-lg">Aqui está a análise completa do seu perfil de comunicação.</p>
                <div className="flex justify-center gap-4 print:hidden">
                    <Button variant="outline" onClick={onRestart} className="text-foreground border-foreground/50 hover:bg-muted/50 hover:text-foreground">
                        <RotateCcw className="mr-2 h-4 w-4" />
                        Refazer Teste
                    </Button>
                    <Button onClick={handlePrint}>
                        <Printer className="mr-2 h-4 w-4" />
                        Imprimir Resultados
                    </Button>
                </div>
            </div>
            
            <section id="social-style">
                <SocialStyleResults results={results.socialStyle} />
            </section>
            
            <Separator />

            <section id="cq-results">
                 <CQResults results={results.cq.scores} />
            </section>

             <div className="text-center my-8 print:hidden">
                <Button variant="outline" onClick={onRestart} className="text-foreground border-foreground/50 hover:bg-muted/50 hover:text-foreground">
                    <RotateCcw className="mr-2 h-4 w-4" />
                    Refazer Teste
                </Button>
            </div>
        </div>
    );
}

