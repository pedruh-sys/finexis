import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { FileText, Building2, Database, Settings, Share2, Cookie, ShieldCheck, UserCheck, Archive, ExternalLink, RefreshCw, Mail } from "lucide-react";

interface TermsModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const sectionIcons = [Building2, Database, Settings, Share2, Cookie, ShieldCheck, UserCheck, Archive, ExternalLink, RefreshCw, Mail];

const sections = [
  {
    title: "1. Quem Somos",
    content: (
      <>
        <p>A Finexis Software é uma empresa de tecnologia especializada no desenvolvimento de sistemas, plataformas digitais e soluções tecnológicas personalizadas para empresas que buscam automatizar processos, integrar operações e escalar seus negócios.</p>
        <p>Nosso site institucional pode ser acessado através do endereço: <strong>www.finexis.com.br</strong></p>
      </>
    ),
  },
  {
    title: "2. Dados que Podemos Coletar",
    content: (
      <>
        <p>Durante a navegação em nosso site ou ao entrar em contato conosco, podemos coletar algumas informações, tais como:</p>
        <p className="font-medium text-foreground">Dados fornecidos diretamente pelo usuário:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Nome</li>
          <li>E-mail</li>
          <li>Telefone</li>
          <li>Nome da empresa</li>
          <li>Cargo</li>
          <li>Informações enviadas através de formulários de contato</li>
        </ul>
        <p>Esses dados podem ser coletados quando o usuário:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Preenche formulários no site</li>
          <li>Solicita contato comercial</li>
          <li>Entra em contato por e-mail ou canais oficiais da empresa</li>
        </ul>
        <p className="font-medium text-foreground">Dados coletados automaticamente:</p>
        <p>Durante a navegação no site, algumas informações podem ser coletadas automaticamente, como:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Endereço IP</li>
          <li>Tipo de navegador</li>
          <li>Dispositivo utilizado</li>
          <li>Páginas acessadas</li>
          <li>Tempo de navegação</li>
          <li>Dados de cookies</li>
        </ul>
        <p>Essas informações ajudam a melhorar a experiência do usuário e o desempenho do site.</p>
      </>
    ),
  },
  {
    title: "3. Como Utilizamos os Dados",
    content: (
      <>
        <p>Os dados coletados podem ser utilizados para as seguintes finalidades:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Responder solicitações e contatos realizados pelo usuário</li>
          <li>Apresentar informações sobre produtos e serviços da Finexis Software</li>
          <li>Melhorar a experiência de navegação no site</li>
          <li>Realizar análises estatísticas sobre o uso do site</li>
          <li>Enviar comunicações institucionais ou comerciais, quando autorizado</li>
          <li>Cumprir obrigações legais ou regulatórias</li>
        </ul>
        <p>A Finexis Software não utiliza dados pessoais para finalidades ilegais ou incompatíveis com esta política.</p>
      </>
    ),
  },
  {
    title: "4. Compartilhamento de Dados",
    content: (
      <>
        <p>A Finexis Software não vende, aluga ou comercializa dados pessoais.</p>
        <p>Os dados poderão ser compartilhados apenas quando necessário, nas seguintes situações:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Com fornecedores ou parceiros tecnológicos que auxiliam na operação do site</li>
          <li>Para cumprimento de obrigações legais ou regulatórias</li>
          <li>Mediante solicitação de autoridades competentes</li>
        </ul>
        <p>Sempre que houver compartilhamento, buscamos garantir que os parceiros adotem padrões adequados de segurança e proteção de dados.</p>
      </>
    ),
  },
  {
    title: "5. Cookies e Tecnologias de Navegação",
    content: (
      <>
        <p>Nosso site pode utilizar cookies e tecnologias similares para melhorar a experiência do usuário e coletar informações sobre o comportamento de navegação.</p>
        <p>Cookies são pequenos arquivos armazenados no dispositivo do usuário que permitem:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Reconhecer preferências de navegação</li>
          <li>Analisar o uso do site</li>
          <li>Melhorar a performance das páginas</li>
        </ul>
        <p>O usuário pode gerenciar ou desativar cookies nas configurações do navegador.</p>
      </>
    ),
  },
  {
    title: "6. Segurança das Informações",
    content: (
      <>
        <p>A Finexis Software adota medidas técnicas e organizacionais para proteger os dados pessoais contra:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Acesso não autorizado</li>
          <li>Alteração indevida</li>
          <li>Divulgação ou perda de informações</li>
        </ul>
        <p>Embora adotemos boas práticas de segurança, nenhum sistema é totalmente livre de riscos. Por isso, recomendamos que os usuários também adotem medidas de proteção em seus dispositivos e conexões.</p>
      </>
    ),
  },
  {
    title: "7. Direitos dos Titulares de Dados",
    content: (
      <>
        <p>De acordo com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018 – LGPD), o titular dos dados possui direitos sobre suas informações pessoais, incluindo:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Confirmar a existência de tratamento de dados</li>
          <li>Acessar os dados pessoais armazenados</li>
          <li>Corrigir dados incompletos ou desatualizados</li>
          <li>Solicitar anonimização, bloqueio ou eliminação de dados</li>
          <li>Revogar consentimentos previamente concedidos</li>
        </ul>
        <p>Caso deseje exercer qualquer desses direitos, o titular poderá entrar em contato através do canal indicado nesta política.</p>
      </>
    ),
  },
  {
    title: "8. Armazenamento e Retenção de Dados",
    content: (
      <>
        <p>Os dados pessoais serão armazenados apenas pelo tempo necessário para cumprir as finalidades descritas nesta política ou conforme exigido por obrigações legais.</p>
        <p>Após esse período, os dados poderão ser eliminados ou anonimizados.</p>
      </>
    ),
  },
  {
    title: "9. Links para Sites de Terceiros",
    content: (
      <>
        <p>O site da Finexis Software pode conter links para sites externos. Esta Política de Privacidade se aplica apenas ao nosso site.</p>
        <p>Recomendamos que os usuários consultem as políticas de privacidade de sites de terceiros antes de fornecer qualquer informação.</p>
      </>
    ),
  },
  {
    title: "10. Alterações nesta Política",
    content: (
      <>
        <p>A Finexis Software poderá atualizar esta Política de Privacidade periodicamente para refletir mudanças em nossos serviços, legislação ou práticas de tratamento de dados.</p>
        <p>Sempre que houver alterações relevantes, a nova versão será publicada em nosso site.</p>
      </>
    ),
  },
  {
    title: "11. Contato",
    content: (
      <p>Caso tenha dúvidas sobre esta Política de Privacidade ou sobre o tratamento de dados pessoais, entre em contato conosco através do e-mail: <strong>contato@finexis.com.br</strong></p>
    ),
  },
];

const TermsModal = ({ open, onOpenChange }: TermsModalProps) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[85vh] p-0 bg-card border-border">
        <ScrollArea className="max-h-[85vh] p-6">
          <DialogHeader className="mb-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <FileText className="w-5 h-5 text-primary" />
              </div>
              <DialogTitle className="text-2xl font-bold text-foreground">Termos de Uso</DialogTitle>
            </div>
          </DialogHeader>

          <div className="space-y-6 text-sm leading-relaxed text-muted-foreground">
            {sections.map((section, i) => {
              const Icon = sectionIcons[i];
              return (
                <div key={i} className="space-y-2">
                  <div className="flex items-center gap-2 text-foreground">
                    <Icon className="w-4 h-4 text-primary" />
                    <h3 className="text-lg font-semibold">{section.title}</h3>
                  </div>
                  <div className="space-y-2">{section.content}</div>
                </div>
              );
            })}
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
};

export default TermsModal;
