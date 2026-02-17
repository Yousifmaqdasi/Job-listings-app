


export type Job = {
    slug: string;
    company_name: string;
    title: string;           
    job_types: string[];
    created_at: number;  // You need to take this then do new Date(the number multiplied by 1000)   
    location: string;       
    description: string;
    url?: string
};



