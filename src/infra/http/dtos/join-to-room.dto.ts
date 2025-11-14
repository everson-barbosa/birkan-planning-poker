export interface JoinToRoomDto {
  readonly roomId: string;
  readonly password?: string;
  readonly player: {
    readonly id: string;
    readonly name: string;
  };
}
