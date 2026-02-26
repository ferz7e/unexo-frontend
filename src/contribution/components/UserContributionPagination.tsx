import { IconButton, Pagination, Flex, ButtonGroup } from "@chakra-ui/react";
import { LuChevronLeft, LuChevronRight } from "react-icons/lu";

import { useContribution } from "../store/useContribution";

const UserContributionPagination = () => {
  /* =========================
  STORE
  ========================= */
  const { userContributionsMeta, fetchUserContributions } = useContribution();

  /* =========================
  HANDLER
  ========================= */
  const handlePageChange = (page: number) => {
    fetchUserContributions(page);
  };

  // No renderizar si no hay meta o hay una sola página
  if (!userContributionsMeta || userContributionsMeta.totalPages <= 1) return null;

  return (
    <Flex p="2" justify="center">
      <Pagination.Root
        count={userContributionsMeta.total}
        pageSize={userContributionsMeta.limit}
        page={userContributionsMeta.page}
        siblingCount={3}
        onPageChange={(details) => handlePageChange(details.page)}>
        <ButtonGroup variant="ghost" size="sm">
          <Pagination.PrevTrigger asChild>
            <IconButton>
              <LuChevronLeft />
            </IconButton>
          </Pagination.PrevTrigger>

          <Pagination.Items
            render={(page) => (
              <IconButton
                variant={{ base: "ghost", _selected: "outline" }}
                onClick={() => handlePageChange(page.value)}>
                {page.value}
              </IconButton>
            )}
          />

          <Pagination.NextTrigger asChild>
            <IconButton>
              <LuChevronRight />
            </IconButton>
          </Pagination.NextTrigger>
        </ButtonGroup>
      </Pagination.Root>
    </Flex>
  );
};

export default UserContributionPagination;
