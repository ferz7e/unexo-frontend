import { Icon, Link, Button } from "@chakra-ui/react";
import { RiWhatsappFill } from "react-icons/ri";

type WhatsAppCtaBtnProps = {
  tel: string | null;
};

export function WhatsAppCtaBtn({ tel }: WhatsAppCtaBtnProps) {
  const href = `https://wa.me/${tel}`;
  return (
    <Link href={href} target="_blank" rel="noopener noreferrer" fontWeight="bold" _hover={{ textDecoration: "none" }}>
      <Button variant="subtle" size="sm">
        <Icon>
          <RiWhatsappFill />
        </Icon>
      </Button>
    </Link>
  );
}
