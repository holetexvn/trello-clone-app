import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import { zodResolver } from '@hookform/resolvers/zod';
import { Plus } from 'lucide-react';
import { useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import z from 'zod';
import { useCreateBoard } from '../queries';
import { ApiError } from '@/lib/api';
import { toast } from 'sonner';

const BACKGROUNDS = [
  'https://images.unsplash.com/photo-1497436072909-60f360e1d4b1?w=800&q=70',
  'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800&q=70',
  'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&q=70',
  'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800&q=70',
];

const schema = z.object({
  title: z.string().min(1, 'Board title is required'),
  backgroundImageLink: z.string().min(1),
});

type FormInput = z.infer<typeof schema>;

const CreateBoardDialog = () => {
  const [open, setOpen] = useState(false);
  // const [selectedBg, setSelectedBg] = useState(BACKGROUNDS[0]);

  const {
    register,
    handleSubmit,
    control,
    setValue,
    formState: { errors },
    reset,
    setError,
  } = useForm<FormInput>({
    resolver: zodResolver(schema),
    defaultValues: { title: '', backgroundImageLink: BACKGROUNDS[0] },
  });

  const selectedBg = useWatch({ control, name: 'backgroundImageLink' });

  const createBoard = useCreateBoard();
  const onSubmit = (values: FormInput) => {
    createBoard.mutate(values, {
      onSuccess: () => {
        setOpen(false);
        reset();
      },
      onError: (error) => {
        if (error instanceof ApiError && error.code === 'VALIDATION_ERROR') {
          setError('title', { message: error.message });
        } else {
          toast.error(
            error instanceof Error ? error.message : 'Something went wrong',
          );
        }
      },
    });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger>
        <Button>
          <Plus className="size-4" />
          Create board
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create a new board</DialogTitle>
        </DialogHeader>
        <form
          className="space-y-4"
          noValidate
          onSubmit={handleSubmit(onSubmit)}
        >
          <div className="space-y-2">
            <Label htmlFor="title">Board title</Label>
            <Input id="title" autoFocus {...register('title')} />
            {errors.title && (
              <p className="text-sm text-destructive">{errors.title.message}</p>
            )}
          </div>
          <div className="space-y-2">
            <Label>Background</Label>
            <div className="flex gap-2">
              {BACKGROUNDS.map((bg) => (
                <button
                  key={bg}
                  type="button"
                  onClick={() => setValue('backgroundImageLink', bg)}
                  className={cn(
                    'h-12 w-16 overflow-hidden rounded-md border-2',
                    selectedBg === bg
                      ? 'border-brand-600'
                      : 'border-transparent',
                  )}
                >
                  <img src={bg} alt="" className="size-full object-cover" />
                </button>
              ))}
            </div>
          </div>
          <DialogFooter>
            <Button type="submit">Create board</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};
export default CreateBoardDialog;
