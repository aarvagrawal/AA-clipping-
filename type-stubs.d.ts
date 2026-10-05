declare var process: any;
declare namespace React { type ReactNode = any; type FormEvent<T=any> = any; type ChangeEvent<T=any> = any; interface Attributes { key?: any } }
declare namespace JSX { interface IntrinsicElements { [elemName: string]: any } }
declare module 'react' {
  export type ReactNode = any; export type FormEvent<T=any> = any; export type ChangeEvent<T=any> = any;
  export function useState<T=any>(v:T): [T,(v:T|((prev:T)=>T))=>void];
  export function useEffect(...args:any[]):any; export function useMemo<T>(f:()=>T,d:any[]):T;
  export function Suspense(...args:any[]): any;
}
declare module 'next/link' { const Link: any; export default Link; }
declare module 'next/navigation' { export function redirect(...a:any[]): any; export function usePathname(): any; export function useRouter(): any; export function useSearchParams(): any; export function notFound(): any; }
declare module 'next/headers' { export function cookies(): any; }
declare module 'next/server' { export class NextResponse { static next(...a:any[]): any; static redirect(...a:any[]): any; } }
declare module 'next' { export type Metadata = any; }
declare module 'next/font/google' { export function Inter(...a:any[]): any; }
declare module 'lucide-react' {
  export const LayoutDashboard:any, Users:any, Film:any, BadgeCheck:any, Settings:any, ArrowRight:any, Clock:any, PlusCircle:any, User:any, Search:any, ExternalLink:any, XCircle:any, CheckCircle2:any, Check:any, Copy:any, ArrowLeft:any, UserCheck:any, UserX:any, Eye:any, Menu:any, X:any, LogOut:any;
}
declare module 'framer-motion' { export const motion:any, AnimatePresence:any; }
declare module '@supabase/ssr' { export function createBrowserClient(...a:any[]): any; export function createServerClient(...a:any[]): any; export type CookieOptions = any; }
declare module '@supabase/supabase-js' { export function createClient(...a:any[]): any; }
