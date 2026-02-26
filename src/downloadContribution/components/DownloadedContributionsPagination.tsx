import { IconButton, Pagination, Flex, ButtonGroup } from "@chakra-ui/react";
import { LuChevronLeft, LuChevronRight } from "react-icons/lu";

import { useDownloadContribution } from "../store/useDownloadContribution";

const DownloadedContributionsPagination = () => {
  /* =========================
     DESESTRUCTURAR STORE
  ========================= */
  const { downloadedContributionsMeta, fetchDownloadedContributions } = useDownloadContribution();

  /* =========================
     HANDLE PAGINACION
  ========================= */
  const handlePageChange = (page: number) => {
    fetchDownloadedContributions(page);
  };

  // No mostrar si no hay meta o solo hay una página
  if (!downloadedContributionsMeta || downloadedContributionsMeta.totalPages <= 1) {
    return null;
  }

  return (
    <Flex p="2" justify="center" alignSelf="center">
      <Pagination.Root
        count={downloadedContributionsMeta.total} // total de items
        pageSize={downloadedContributionsMeta.limit} // items por página
        page={downloadedContributionsMeta.page} // página actual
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

export default DownloadedContributionsPagination;
