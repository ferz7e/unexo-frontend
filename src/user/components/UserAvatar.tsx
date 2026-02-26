import { useAuth } from "../../auth/stores/useAuth";
import { Avatar, Icon, Box } from "@chakra-ui/react";
import { MdVerified } from "react-icons/md";

export const UserAvatar = () => {
  /* =========================
  DESESTRUCTURAR STORE
  ========================= */
  const { user } = useAuth();

  /* =========================
  VARIABLES
  ========================= */
  const isPrivileged = user?.role === "founder";

  return (
    <Box position="relative" display="inline-block">
      <Avatar.Root size={{ base: "sm", lg: "lg" }} bg={isPrivileged ? "blue.600" : "gray.200"} color="black">
        <Avatar.Fallback name={user?.name} />
        <Avatar.Image
          src={isPrivileged ? "https://res.cloudinary.com/dgtcs3twg/image/upload/v1772054866/5_ixw3aa.png" : undefined}
        />
      </Avatar.Root>
      {isPrivileged && (
        <Icon position="absolute" top="0" right="-2" p="1" bg="bg.panel" color="blue.600" borderRadius="full" size="md">
          <MdVerified />
        </Icon>
      )}
    </Box>
  );
};
