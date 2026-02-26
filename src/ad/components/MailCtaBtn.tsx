import { Icon, Link, Button } from "@chakra-ui/react";
import { MdEmail } from "react-icons/md";

type MailCtaBtnProps = {
  mail: string | null;
};

export function MailCtaBtn({ mail }: MailCtaBtnProps) {
  if (!mail) return null;

  const href = `mailto:${mail}`;

  return (
    <Link href={href} fontWeight="bold" _hover={{ textDecoration: "none" }}>
      <Button variant="subtle" size="sm">
        <Icon>
          <MdEmail />
        </Icon>
      </Button>
    </Link>
  );
}
