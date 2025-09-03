import React from 'react';
import {
  HStack,
  Button,
  Text,
  IconButton,
  useColorModeValue,
} from '@chakra-ui/react';
import { ChevronLeftIcon, ChevronRightIcon } from '@chakra-ui/icons';

export interface BlogNavigationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export const BlogNavigation: React.FC<BlogNavigationProps> = ({
  currentPage,
  totalPages,
  onPageChange,
}) => {
  const buttonBg = useColorModeValue('white', 'gray.700');
  const activeBg = useColorModeValue('debian.500', 'debian.400');
  const activeColor = useColorModeValue('white', 'gray.900');

  // Generate page numbers to show
  const getPageNumbers = () => {
    const pages: (number | string)[] = [];
    const delta = 2; // Number of pages to show on each side of current page

    // Always show first page
    if (1 < currentPage - delta) {
      pages.push(1);
      if (2 < currentPage - delta) {
        pages.push('...');
      }
    }

    // Show pages around current page
    for (
      let i = Math.max(1, currentPage - delta);
      i <= Math.min(totalPages, currentPage + delta);
      i++
    ) {
      pages.push(i);
    }

    // Always show last page
    if (totalPages > currentPage + delta) {
      if (totalPages - 1 > currentPage + delta) {
        pages.push('...');
      }
      pages.push(totalPages);
    }

    return pages;
  };

  const pageNumbers = getPageNumbers();

  return (
    <HStack spacing={2} justify="center" wrap="wrap">
      {/* Previous button */}
      <IconButton
        aria-label="Previous page"
        icon={<ChevronLeftIcon />}
        onClick={() => onPageChange(currentPage - 1)}
        isDisabled={currentPage === 1}
        variant="outline"
        size="sm"
      />

      {/* Page numbers */}
      {pageNumbers.map((page, index) => (
        <React.Fragment key={index}>
          {page === '...' ? (
            <Text px={2} py={1} fontSize="sm" color="gray.500">
              ...
            </Text>
          ) : (
            <Button
              size="sm"
              variant={page === currentPage ? 'solid' : 'outline'}
              bg={page === currentPage ? activeBg : buttonBg}
              color={page === currentPage ? activeColor : undefined}
              onClick={() => onPageChange(page as number)}
              minW="40px"
              _hover={{
                bg: page === currentPage ? activeBg : undefined,
              }}
            >
              {page}
            </Button>
          )}
        </React.Fragment>
      ))}

      {/* Next button */}
      <IconButton
        aria-label="Next page"
        icon={<ChevronRightIcon />}
        onClick={() => onPageChange(currentPage + 1)}
        isDisabled={currentPage === totalPages}
        variant="outline"
        size="sm"
      />

      {/* Page info */}
      <Text fontSize="sm" color="gray.500" ml={4}>
        Page {currentPage} of {totalPages}
      </Text>
    </HStack>
  );
};