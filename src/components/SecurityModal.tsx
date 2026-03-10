import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Shield, Lock, KeyRound, ShieldCheck, Monitor, UserCheck, AlertTriangle, Server, RefreshCw, Mail } from "lucide-react";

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
              <DialogTitle className="text-2xl font-bold text-foreground">Política de Segurança da Informação</DialogTitle>
            </div>
          </DialogHeader>

          <div className="space-y-6 text-sm leading-relaxed text-muted-foreground">
            <p>
              A Finexis Software está comprometida com a proteção das informações e com a segurança dos dados de seus usuários, clientes e parceiros. Esta Política de Segurança descreve as medidas adotadas pela empresa para proteger as informações coletadas através de seu site e de seus serviços digitais.
            </p>
            <p>
              Nosso objetivo é garantir a confidencialidade, integridade e disponibilidade das informações, adotando boas práticas de segurança da informação e conformidade com a legislação aplicável.
            </p>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-foreground">
                <ShieldCheck className="w-4 h-4 text-primary" />
                <h3 className="text-lg font-semibold">1. Compromisso com a Segurança da Informação</h3>
              </div>
              <p>A Finexis Software adota práticas e procedimentos voltados para a proteção das informações e dos sistemas sob sua responsabilidade, buscando reduzir riscos relacionados a:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Acesso não autorizado</li>
                <li>Perda de dados</li>
                <li>Uso indevido de informações</li>
                <li>Ataques cibernéticos</li>
                <li>Falhas operacionais</li>
              </ul>
              <p>Essas práticas são constantemente revisadas para acompanhar a evolução tecnológica e as melhores práticas do setor.</p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-foreground">
                <Lock className="w-4 h-4 text-primary" />
                <h3 className="text-lg font-semibold">2. Proteção de Dados</h3>
              </div>
              <p>A Finexis Software trata os dados pessoais de acordo com as diretrizes da Lei Geral de Proteção de Dados (Lei nº 13.709/2018 – LGPD).</p>
              <p>Adotamos medidas técnicas e organizacionais para garantir que os dados pessoais sejam tratados de forma segura, responsável e transparente.</p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-foreground">
                <KeyRound className="w-4 h-4 text-primary" />
                <h3 className="text-lg font-semibold">3. Medidas de Segurança</h3>
              </div>
              <p>Para garantir a proteção das informações, utilizamos diversas práticas de segurança, incluindo:</p>
              <p className="font-medium text-foreground">Criptografia de dados</p>
              <p>Utilização de protocolos seguros de comunicação (HTTPS/SSL) para proteger as informações transmitidas entre o usuário e o site.</p>
              <p className="font-medium text-foreground">Controle de acesso</p>
              <p>Restrição de acesso a informações sensíveis apenas a pessoas autorizadas.</p>
              <p className="font-medium text-foreground">Monitoramento de sistemas</p>
              <p>Acompanhamento contínuo da infraestrutura tecnológica para identificação de atividades suspeitas ou tentativas de acesso indevido.</p>
              <p className="font-medium text-foreground">Atualizações de segurança</p>
              <p>Manutenção constante dos sistemas e plataformas utilizados para garantir proteção contra vulnerabilidades conhecidas.</p>
              <p className="font-medium text-foreground">Boas práticas de desenvolvimento</p>
              <p>Os sistemas desenvolvidos pela Finexis seguem padrões de desenvolvimento seguro e arquitetura tecnológica preparada para minimizar riscos.</p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-foreground">
                <UserCheck className="w-4 h-4 text-primary" />
                <h3 className="text-lg font-semibold">4. Responsabilidade do Usuário</h3>
              </div>
              <p>Embora a Finexis Software adote diversas medidas de segurança, a proteção das informações também depende de boas práticas por parte dos usuários.</p>
              <p>Recomendamos que os usuários:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Utilizem dispositivos e redes seguras para acessar o site</li>
                <li>Não compartilhem informações confidenciais em ambientes públicos</li>
                <li>Mantenham seus dispositivos protegidos com antivírus e atualizações de segurança</li>
                <li>Evitem acessar links suspeitos ou fornecer informações pessoais em canais não oficiais</li>
              </ul>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-foreground">
                <AlertTriangle className="w-4 h-4 text-primary" />
                <h3 className="text-lg font-semibold">5. Incidentes de Segurança</h3>
              </div>
              <p>Em caso de identificação de incidentes de segurança que possam comprometer dados ou sistemas, a Finexis Software adotará medidas adequadas para:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Investigar o incidente</li>
                <li>Mitigar riscos e impactos</li>
                <li>Reforçar medidas de segurança</li>
                <li>Cumprir eventuais obrigações legais relacionadas à comunicação de incidentes</li>
              </ul>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-foreground">
                <Server className="w-4 h-4 text-primary" />
                <h3 className="text-lg font-semibold">6. Infraestrutura Tecnológica</h3>
              </div>
              <p>A infraestrutura tecnológica utilizada pela Finexis Software é projetada para oferecer:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Alta disponibilidade</li>
                <li>Proteção contra acessos indevidos</li>
                <li>Monitoramento contínuo</li>
                <li>Redundância e boas práticas de segurança</li>
              </ul>
              <p>Essas medidas ajudam a garantir maior confiabilidade e segurança para os serviços e sistemas desenvolvidos pela empresa.</p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-foreground">
                <RefreshCw className="w-4 h-4 text-primary" />
                <h3 className="text-lg font-semibold">7. Atualizações desta Política</h3>
              </div>
              <p>A Finexis Software poderá atualizar esta Política de Segurança periodicamente para refletir melhorias em seus processos, mudanças tecnológicas ou atualizações na legislação aplicável.</p>
              <p>Recomendamos que os usuários consultem esta página regularmente para acompanhar eventuais atualizações.</p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-foreground">
                <Mail className="w-4 h-4 text-primary" />
                <h3 className="text-lg font-semibold">8. Contato</h3>
              </div>
              <p>Caso tenha dúvidas sobre esta Política de Segurança ou sobre práticas de proteção de dados da Finexis Software, entre em contato através do e-mail: <strong>contato@finexis.com.br</strong></p>
            </div>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
};

export default SecurityModal;
