import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Shield, Lock, KeyRound, ShieldCheck } from "lucide-react";

interface SecurityModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const SecurityModal = ({ open, onOpenChange }: SecurityModalProps) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[85vh] p-0 bg-card border-border">
        <ScrollArea className="max-h-[85vh] p-6">
          <DialogHeader className="mb-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <Shield className="w-5 h-5 text-primary" />
              </div>
              <DialogTitle className="text-2xl font-bold text-foreground">Segurança</DialogTitle>
            </div>
          </DialogHeader>

          <div className="space-y-6 text-sm leading-relaxed text-muted-foreground">
            <p>
              Na Finexis, a segurança é um princípio fundamental na construção de nossas soluções tecnológicas. Nossas plataformas são desenvolvidas com foco em proteção de dados, confiabilidade operacional e integridade das transações, garantindo que empresas possam operar com tranquilidade em ambientes digitais cada vez mais complexos.
            </p>
            <p>
              Adotamos práticas modernas de desenvolvimento seguro e infraestrutura robusta para proteger informações, processos e comunicações dentro de todo o ecossistema da plataforma.
            </p>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-foreground">
                <KeyRound className="w-4 h-4 text-primary" />
                <h3 className="text-lg font-semibold">Autenticação Segura</h3>
              </div>
              <p>
                Utilizamos um sistema de autenticação robusto baseado em JWT (JSON Web Tokens), projetado para garantir que apenas usuários autorizados tenham acesso aos recursos da plataforma. Esse mecanismo utiliza tokens criptograficamente seguros, que validam a identidade do usuário em cada requisição realizada ao sistema.
              </p>
              <p>
                Os tokens possuem ciclo de vida controlado e podem ser renovados automaticamente, reduzindo riscos associados a sessões prolongadas e garantindo maior proteção contra acessos não autorizados. Esse modelo também permite uma arquitetura moderna e escalável, adequada para aplicações distribuídas e integrações seguras entre serviços.
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-foreground">
                <Lock className="w-4 h-4 text-primary" />
                <h3 className="text-lg font-semibold">Proteção de Sessões e Acessos</h3>
              </div>
              <p>
                A plataforma implementa mecanismos adicionais de controle de acesso e validação de sessões, assegurando que cada interação com o sistema seja devidamente autenticada e monitorada. Isso contribui para prevenir tentativas de acesso indevido, proteger credenciais e manter a integridade das operações realizadas pelos usuários.
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-foreground">
                <ShieldCheck className="w-4 h-4 text-primary" />
                <h3 className="text-lg font-semibold">Compromisso com Segurança</h3>
              </div>
              <p>
                A Finexis mantém um compromisso contínuo com a evolução de suas práticas de segurança, adotando tecnologias modernas e metodologias reconhecidas para garantir que seus clientes operem em um ambiente confiável, resiliente e preparado para os desafios da economia digital.
              </p>
            </div>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
};

export default SecurityModal;
