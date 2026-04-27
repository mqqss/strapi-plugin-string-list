import * as React from 'react';
import { Box, Button, Field, Flex, IconButton, TextInput } from '@strapi/design-system';
import { Plus, Trash } from '@strapi/icons';

type StringListInputProps = {
  disabled?: boolean;
  error?: string | boolean;
  hint?: React.ReactNode;
  label?: React.ReactNode;
  labelAction?: React.ReactNode;
  name?: string;
  onChange?: (name: string, value: string[]) => void;
  required?: boolean;
  value?: unknown;
};

const toStringList = (value: unknown): string[] => {
  if (!Array.isArray(value)) {
    return [];
  }

  return value.map((item) => (typeof item === 'string' ? item : String(item ?? '')));
};

const StringListInput = ({
  disabled = false,
  error,
  hint,
  label,
  labelAction,
  name = 'string-list',
  onChange,
  required = false,
  value,
}: StringListInputProps) => {
  const items = React.useMemo(() => toStringList(value), [value]);

  const emitChange = React.useCallback(
    (nextItems: string[]) => {
      onChange?.(name, nextItems);
    },
    [name, onChange]
  );

  const handleItemChange = (index: number, nextValue: string) => {
    const nextItems = [...items];
    nextItems[index] = nextValue;
    emitChange(nextItems);
  };

  const handleAdd = () => {
    emitChange([...items, '']);
  };

  const handleRemove = (index: number) => {
    emitChange(items.filter((_, itemIndex) => itemIndex !== index));
  };

  return (
    <Field.Root name={name} id={name} error={error} hint={hint} required={required}>
      <Flex direction="column" alignItems="stretch" gap={2}>
        {label ? <Field.Label action={labelAction}>{label}</Field.Label> : null}

        <Flex direction="column" alignItems="stretch" gap={2}>
          {items.map((item, index) => {
            const itemName = `${name}.${index}`;

            return (
              <Flex key={itemName} alignItems="center" gap={2}>
                <Box grow={1}>
                  <TextInput
                    aria-label={`第 ${index + 1} 条`}
                    disabled={disabled}
                    id={itemName}
                    name={itemName}
                    onChange={(event) => handleItemChange(index, event.target.value)}
                    placeholder="请输入内容"
                    value={item}
                  />
                </Box>

                <IconButton
                  disabled={disabled}
                  label={`删除第 ${index + 1} 条`}
                  onClick={() => handleRemove(index)}
                  type="button"
                  variant="ghost"
                >
                  <Trash />
                </IconButton>
              </Flex>
            );
          })}

          <Box>
            <Button
              disabled={disabled}
              onClick={handleAdd}
              size="S"
              startIcon={<Plus />}
              type="button"
              variant="secondary"
            >
              添加一条
            </Button>
          </Box>
        </Flex>

        <Field.Hint />
        <Field.Error />
      </Flex>
    </Field.Root>
  );
};

export default StringListInput;
